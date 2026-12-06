---
description: 将 UniFi Access 与 Home Assistant 集成的说明。
ha_release: 2026.4
ha_domain: unifi_access
---

**UniFi Access** {% term integration %} 集成允许您从 Home Assistant 控制和监控 [Ubiquiti UniFi Access](https://ui.com/door-access) 设备。

UniFi Access 是 [Ubiquiti](https://ui.com) 推出的一套现代化的基于 IP 的门禁控制系统。它支持多种门禁读卡器、门锁和集线器，可通过本地 UniFi Access 控制器（例如 UniFi Dream Machine Pro 或专用的 UniFi Access 应用主机）进行管理。

通过此集成，您可以解锁门、查看门是开还是关、接收门铃通知，并直接在 Home Assistant 仪表盘和自动化中跟踪门禁事件。

此集成通过本地网络使用 REST API 和 WebSocket 接口与 UniFi Access 控制器通信，无需轮询即可提供实时的门状态更新。

## 支持的设备

此集成支持由 UniFi Access 控制器管理的任何门，包括配备以下设备的门：

- UniFi Access Reader（UA Reader、UA Reader Pro、UA Reader Lite）
- UniFi Access Lock（UA Lock）
- UniFi Access Hub（UA Hub、UA Hub Ultra）

## 前提条件

在设置此集成之前，请确保您具备以下条件：

- 一台正在运行的 UniFi Access 控制器（例如，安装在 UniFi Dream Machine Pro 或 Cloud Key Gen2 Plus 上并已安装 Access 应用）。
- 在 UniFi Access 控制器的网页界面中生成的 API 令牌：
  1. 在浏览器中打开您主机的 IP 地址，并在顶部选择 **Access**。
  2. 在左侧菜单中，前往 **Settings** > **General**，然后在 **API Token** 下选择 **Create New**。
  3. 为令牌取一个描述性名称，例如 _Home Assistant_，并复制它——您在设置过程中将需要它。

  有关完整详情，请参阅 Ubiquiti 的 [Getting Started with the Official UniFi API](https://help.ui.com/hc/en-us/articles/30076656117655-Getting-Started-with-the-Official-UniFi-API) 以及 [UniFi Access API 参考（PDF）](https://assets.identity.ui.com/unifi-access/api_reference.pdf)中的“1.1 Create API Token & Download API Documentation”章节。
- 您的 Home Assistant 实例必须能够在本地网络中访问 UniFi Access 控制器。

{% important %}
请按照上面的说明，在 **UniFi Access** 控制器的网页界面中创建令牌。不要使用主机的 **Integrations** 页面（UniFi OS Control Plane），那里创建的是 UniFi Protect API 密钥。在那里创建的密钥属于主机本身，UniFi Access 会拒绝该密钥，并提示该密钥与 UniFi Protect 关联。在较新的主机上，这两个页面看起来很相似，因此很容易选错。
{% endimportant %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "UniFi Access 控制器的主机名或 IP 地址。"
API Token:
  description: "在 UniFi Access 控制器设置中生成的 API 令牌。有关如何创建令牌，请参阅[前提条件](#prerequisites)。"
Verify SSL:
  description: "是否验证控制器的 SSL 证书。如果您使用的是自签名证书，请禁用此选项。默认禁用。"
{% endconfiguration_basic %}

## 支持的功能

### 实体

**UniFi Access** 集成提供以下实体。

#### 按钮

在您的 UniFi Access 控制器中注册的每扇门都会在 Home Assistant 中表示为一个**解锁按钮**实体。

- **Unlock**：触发已配置的门锁继电器，在配置的时长内打开门。

#### 事件

每扇门提供两个**事件**实体：

- **Doorbell**：当有人按下门上的门铃时，触发 `ring` 事件。

  {% note %}
  门铃实体是为所有门创建的，因为 UniFi Access API 不提供每扇门的门铃功能信息。并非所有硬件组合都支持门铃响铃事件，目前也没有官方的支持组合列表。如果您没有收到响铃事件，则您的设备可能不支持此功能。
  {% endnote %}

- **Access**：当有人尝试解锁门时触发事件：
  - `access_granted`：门已成功解锁（API 结果：`ACCESS`）。
  - `access_denied`：访问尝试被拒绝（API 结果：`BLOCKED` 或任何其他非 `ACCESS` 值）。

  该事件在可用时包含以下附加属性：
  - `actor`：尝试访问的人员姓名。
  - `authentication`：使用的身份验证方式（例如 NFC、PIN 码、人脸）。
  - `result`：来自 UniFi Access 控制器的原始结果（例如 `ACCESS`、`BLOCKED`）。

#### 图像

- **Door thumbnail**
  - **描述**：显示门的摄像头捕获的最新快照。每当 UniFi Access 控制器通过 WebSocket 发送新缩略图时（例如在门禁事件之后），图像都会自动更新。

#### 二进制传感器

在您的 UniFi Access 控制器中注册的每扇门都由一个报告门位置的**二进制传感器**实体表示。

- **Door**：门打开时开启，门关闭时关闭。

#### 开关

该集成提供两个开关实体，用于控制 UniFi Access 控制器的紧急模式。

{% important %}
这些开关会同时影响控制器管理的_所有_门，并直接关系到物理安全与人身安全。请务必在您的仪表盘中限制对这些开关的访问，并避免在自动化中意外触发它们。
{% endimportant %}

- **Evacuation**
  - **描述**：激活或停用 UniFi Access 控制器上的疏散模式。开启后，控制器管理的所有门都将解锁，以便疏散。
- **Lockdown**
  - **描述**：激活或停用 UniFi Access 控制器上的封锁模式。开启后，控制器会触发全设施封锁，锁定所有门以限制访问。

#### 选择器

对于支持临时锁定规则（temporary lock rules）的控制器，每扇门都提供以下选择器实体：

- **Door Lock Rule**：设置该门当前生效的临时锁定规则。可用选项为 `custom`、`keep_lock`、`keep_unlock`、`lock_early`、`lock_now`、`reset` 和 `schedule`。当没有临时规则生效时返回 `unknown`。

#### 传感器

对于支持临时锁定规则的控制器，每扇门还提供以下诊断传感器实体：

- **Rule End Time**：报告当前生效的临时锁定规则的到期日期和时间。当没有临时规则生效或规则没有到期时间时返回 `unknown`。

{% include integrations/actions.md %}

## 数据更新

该集成使用基于 WebSocket 的本地推送架构。当门的锁定或位置状态发生变化，或紧急模式（疏散或封锁）被更新时，UniFi Access 控制器会实时向 Home Assistant 推送更新。不执行任何 {% term polling %} 轮询。

## 示例

### 门铃响铃时发送通知

当有人按响 UniFi Access 门铃时，在手机上收到通知或触发任何动作。

{% blueprint_example blueprint="unifi_access/doorbell_notification.yaml" %}

### 响应门禁事件

当有人解锁门或访问尝试被拒绝时，发送通知或触发动作。

{% blueprint_example blueprint="unifi_access/door_access_notification.yaml" %}

### 将 UniFi Access 解锁按钮用作 HomeKit 门锁

HomeKit 原生支持门锁，让您可以通过 Siri 或家庭（Home）应用解锁门。由于电锁口（door strike）仅支持瞬时解锁脉冲——没有可读取的物理锁定状态——UniFi Access 集成将开门器正确地建模为**按钮**实体。这是有意为之的设计，无法在集成本身内更改。因此，HomeKit Bridge 无法直接将它们作为门锁公开。

您可以通过创建一个包装解锁按钮的**模板锁（Template Lock）**辅助元素来解决此问题。该锁始终报告为_已锁定_（因为门在瞬时脉冲后会重新上锁），而解锁动作则调用该按钮。HomeKit 可以很好地处理这种模式。

#### 步骤 1：创建模板锁辅助元素

1. 前往 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}。
2. 选择 **+ Create helper**。
3. 选择 **Template**，然后选择 **Template Lock**。
4. 填写表单：
   - **Name**：例如 `Front door`。
   - **Value template**：输入 `true`（这使锁始终报告为_已锁定_，对于每次脉冲后都会重新上锁的门来说是正确的）。
   - **Lock action**：留空（无操作）。
   - **Unlock action**：使用动作选择器选择 `button.press`，然后选择您的 UniFi Access 解锁按钮实体，例如 `button.front_door_unlock`。
   - **Open action**：留空。
5. 选择 **Submit**。

#### 步骤 2：将锁公开给 HomeKit Bridge

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并打开您的 **HomeKit Bridge** 集成。
2. 在您的桥接实例上选择 **Configure**。
3. 确认新创建的 `lock.front_door` 实体没有被过滤掉。如有需要，请在实体过滤器下显式添加它。
4. 重启 Home Assistant，以便 HomeKit Bridge 识别新的锁实体。

重启后，HomeKit Bridge 会自动将该实体作为**门锁（Door Lock）**配件在家庭应用中公开。

#### 工作原理

- 说_“Hey Siri, unlock the front door”_会向 Home Assistant 发送解锁命令，Home Assistant 会对 UniFi Access 解锁按钮调用 `button.press`。
- 门会短暂打开，然后自动重新上锁。
- 由于值模板始终返回 `true`（已锁定），HomeKit 会在脉冲后正确地再次将门显示为已锁定——无需额外的自动化。

## 已知限制

- **无针对单扇门的锁定命令**：UniFi Access API 仅支持解锁单个门实体。控制器范围的封锁紧急模式是一项独立功能，可以同时锁定所有门。
- **单一控制器**：每个配置条目连接一台 UniFi Access 控制器。如果您有多台控制器，请为每台控制器添加单独的集成条目。

## 故障排除

### 无法连接到控制器

#### 症状：设置过程中出现“Could not connect”错误

在尝试设置集成时，表单显示连接错误。

##### 描述

这意味着您的 Home Assistant 实例无法在网络中访问 UniFi Access 控制器。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 确认您的 Home Assistant 实例可以访问 UniFi Access 控制器（检查主机名或 IP 地址）。
2. 确保没有防火墙阻止该连接。
3. 确保控制器上的 UniFi Access 应用正在运行。

### 身份验证无效

#### 症状：设置过程中出现“Invalid authentication”错误

集成在尝试连接时报告身份验证无效。

##### 描述

API 令牌可能已被撤销、已过期或输入有误。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 确认 API 令牌在 UniFi Access 控制器设置中未被撤销或过期。
2. 重新输入令牌或生成一个新令牌。
3. 如果集成已经设置完成，请使用集成设置中的 **Reconfigure** 选项。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

移除后，您可能还需要在 UniFi Access 控制器设置中撤销该 API 令牌。
