---
description: 将 TP-Link 智能家居设备集成到 Home Assistant 的说明。
ha_release: 0.89
ha_domain: tplink
---

**TP-Link Smart Home** {% term integration %} 集成允许您控制 [TP-Link Kasa 智能家居设备](https://www.kasasmart.com/) 和 [TP-Link Tapo 设备](https://www.tapo.com/)，例如摄像头、门铃、门铃提示器、灯具、插座、墙壁开关、扫地机器人、集线器以及连接到集线器的设备。

## 您可以用此集成做什么

TP-Link 集成让您可以做很多事情，例如根据日程或事件开关设备、在 Home Assistant 仪表盘中监控能耗、查看摄像头实时画面，以及手动或通过自动化控制设备配置。

## 前提条件

您需要先对新购买的设备进行配置，使其连接到您的网络，然后才能通过集成添加。这可以通过 [kasa 命令行工具](https://python-kasa.readthedocs.io/en/latest/cli.html#provisioning) 完成，或者在尝试将其添加到 Home Assistant 之前，先将其添加到官方 Kasa 或 Tapo 应用中。TP-Link 其他产品的一些应用（例如 Deco 应用）也允许添加 Kasa 和 Tapo 设备。由于这些设备使用同一个 TP-Link 云账户进行授权，因此它们也可以与此集成配合使用。

如果您的设备是较新的 Kasa 或 Tapo 设备，则需要您的 TP-Link 云用户名和密码来进行本地访问认证。
如果您的设备是较旧的、目前无需认证的设备，您可以考虑禁用自动固件更新以保持这种状态。

{% include integrations/config_flow.md %}

{% configuration_basic %}

Host:
  description: |
    TP-Link 设备的主机名或 IP 地址。
Username:
  description: |
    您的 TP-Link 云用户名，即您的*区分大小写*的电子邮件地址。Tapo 和较新的 Kasa 设备需要此项。
Password:
  description: |
    您的 TP-Link 云密码。Tapo 和较新的 Kasa 设备需要此项。
Live view:
  description: |
    勾选启用实时画面后，将为 Tapo 摄像头创建实时画面摄像头实体。需要您在 Tapo 应用的 **设备设置** > **高级设置** > **摄像头账户** 中设置的摄像头账户凭据。
Camera account username:
  description: |
    您在 Tapo 应用中配置的摄像头账户用户名。
Camera account password:
  description: |
    您在 Tapo 应用中为该设备配置的摄像头账户密码。

{% endconfiguration_basic %}

## 支持的设备

有关包括硬件和固件版本在内的最新列表，请参阅 [python-kasa 支持的设备](https://python-kasa.readthedocs.io/en/stable/SUPPORTED.html)。

未列在下面的设备可能也能工作，但如果遇到问题，请向 [python-kasa](https://github.com/python-kasa/python-kasa) 提交错误报告。

{% note %}
连接到集线器的 Tapo 按钮 S200B 和 S200D 目前不支持按钮按下时的警报功能。
{% endnote %}

{% note %}
某些固件版本需要先明确启用第三方集成，才允许从 Home Assistant 访问。请参阅[第三方兼容性](#third-party-compatibility)。
{% endnote %}

### 支持的 Kasa 设备

- **插座**：EP10、EP25[^2]、HS100[^2]、HS103、HS105、HS110、KP100、KP105、KP115、KP125、KP125M[^1]、KP401
- **插线板**：EP40、EP40M[^1]、HS107、HS300、KP200、KP303、KP400
- **墙壁开关**：ES20M、HS200[^2]、HS210、HS220[^2]、KP405、KS200、KS200M、KS205[^1]、KS220、KS220M、KS225[^1]、KS230、KS240[^1]
- **灯泡**：KL110、KL110B、KL120、KL125、KL130、KL135、KL50、KL60、LB100、LB110、LB130
- **灯带**：KL400L10、KL400L5、KL420L5、KL430
- **集线器**：KH100[^1]
- **连接到集线器的设备[^3]**：KE100[^1]、KE110[^1]

### 支持的 Tapo 设备

Tapo 设备需要认证。

- **插座**：P100、P105、P110、P110M、P115、P116M、P125M、P135、TP10、TP15
- **插线板**：P210M、P300、P304M、P306、P316M、TP25
- **墙壁开关**：S210、S220、S500、S500D、S505、S505D、S515D、TS15
- **灯泡**：L430C、L430P、L510B、L510E、L530B、L530E、L530EA、L535E、L630
- **灯带**：L900-10、L900-5、L920-5、L930-5
- **摄像头**：C100、C101、C110、C120、C200、C210、C220、C225、C325WB、C460、C520WS、C720、TC40、TC65、TC70
- **门铃和门铃提示器**：D100C、D130、D230、TD21
- **扫地机器人**：RV20 Max Plus、RV30 Max
- **集线器**：H100、H200
- **连接到集线器的设备[^3]**：S200B、S200D、T100、T110、T300、T310、T315

[^1]: 该型号需要认证
[^2]: 较新版本需要认证
[^3]: 设备可能可在 TAPO/KASA 品牌的集线器之间使用


## 支持的功能

### 摄像头、门铃和门铃提示器

目前仅支持 Tapo 摄像头、门铃和门铃提示器。
为了在支持实时画面的设备上使用实时画面，您需要在 Tapo 应用的 **设备设置** > **高级设置** > **摄像头账户** 中启用您的摄像头账户。
如果您不想这样做，请在添加设备时保持 **实时画面** 未勾选。之后可以使用集成条目上的 `reconfigure` 选项进行更改。

根据摄像头支持的功能，您可以控制各种设置，例如隐私模式、平移/俯仰以及移动侦测警报。

### 灯具

灯泡、灯带和调光开关会添加灯光实体。
根据设备支持的功能，集成将允许更改亮度、颜色、色温和灯光效果。

如果设备支持灯光效果，可以从灯光卡片底部选择。
还支持灯光预设，可以通过设备页面上的配置预设下拉菜单进行设置。

根据设备支持的功能，您还可以控制各种其他配置设置，例如开/关过渡和自动开/关。

### 插座和开关

插座、简易墙壁开关和插线板会添加开关实体。除了开关设备之外，您还可以控制设备支持的各种配置选项，例如自动开/关和自动固件更新。

### 扫地机器人

扫地机器人会添加吸尘器实体。除了启动和暂停设备之外，您还可以让它们返回充电座、定位它们，以及控制各种配置选项，例如风速。

### 能耗监控

如果设备支持能耗监控，将会为其能耗指标创建传感器，这些数据可以输入到 Home Assistant 能源仪表盘中。

### 连接到集线器的设备

支持各种连接到集线器的设备，例如提供温控、移动侦测、湿度监控和漏水检测的设备。


## 数据更新

设备每 5 秒轮询一次数据更新。当您通过 Home Assistant 进行更改（例如打开设备）时，设备的状态会立即更新，而无需等待下一次轮询。
该集成在本地连接设备，无需经过 TP-Link 云。这与原生的 Tapo 和 Kasa 应用不同，后者在设备可以访问互联网时会通过 TP-Link 云连接设备。

## 已知限制

### 第三方兼容性

某些固件版本需要先明确启用第三方集成，才允许从 Home Assistant 访问。这可能影响 Tapo 和 Kasa 产品线中的设备，包括某些摄像头、集线器和插座。

如果您遇到认证或通信问题，请确保在官方厂商应用中启用了 **第三方兼容性**。根据您要集成的设备，该选项可以在原生 Tapo 应用的 **Tapo Lab** > **第三方兼容性** 下，或 Kasa 应用的 **设置** > **第三方兼容性** 下找到。

或者，您可以恢复出厂设置，然后阻止设备访问互联网。

### 子网和发现

如果设备与 Home Assistant 位于不同的子网，自动发现将无法工作。
在这种情况下，建议通过 IP 地址添加设备，并将其配置为静态 IP 地址，以防止 IP 地址变化时出现问题。

### 按钮

连接到集线器的 Tapo 按钮 S200B 和 S200D 目前不支持按钮按下时的警报功能。

### 连接到集线器的摄像头

连接到集线器的摄像头将在未来得到支持。出于电池方面的考虑，它们不支持实时画面。

### Kasa 灯泡不支持灯光效果

Kasa 灯泡目前不支持灯光效果。

### Kasa 插线板

由于设备的限制，Kasa 插线板子插座的能耗监控状态每 60 秒才更新一次。

如有需要，您可以通过 **设置** > **工具** > **动作** > **Home Assistant Core Integration: Update entity** 手动触发更新，并传入子实体列表。

## 故障排除

### 设备连接

- 注意上面关于子网的已知限制。
- 确保您的用户名是您的 TP-Link 云用户名，即您*区分大小写*的电子邮件地址。
- 如果遇到认证或通信错误，请检查上面的[第三方兼容性](#third-party-compatibility)限制。
- 禁用或移除任何与此集成支持的 TPLink 设备交互的自定义集成。
- 确保 Home Assistant 与设备之间的网络连接稳定。
- 在添加新设备之前，请先拔掉网络中现有的 TP-Link/Tapo 设备。TP-Link Simple Setup（TSS）协议会从现有设备共享凭据，可能会破坏认证。如果问题仍然存在，请将新设备恢复出厂设置，并在没有其他 TP-Link 设备处于活动状态的情况下重新添加。
- 查看下面的[已报告的连接解决方案](#reported-connection-solutions)部分。
- 查看[支持的设备列表](#supported-devices)，确认该设备是否经过测试可以与此集成配合使用。
- 尝试运行 [kasa 工具](https://github.com/python-kasa/python-kasa)连接设备。一种简单的方法是[安装 uv](https://docs.astral.sh/uv/getting-started/installation/) 并运行 `uvx --from python-kasa kasa --username <tplink cloud username> --password <tplink cloud password>`
- 提交支持问题。请参阅[下面的部分](#raising-support-issues)了解指南。

#### 已报告的连接解决方案

以下是 Home Assistant 用户报告的解决设备连接问题的一些方法：

- 将您的 TP-Link 云用户名电子邮件的首字母改为大写。这可能是因为首次输入到 Tapo 应用时被自动大写了。
- 从 Tapo 应用中移除设备，然后通过搜索正确的型号重新添加（即不要使用自动发现）
- 退出 Tapo 和 Kasa 应用，将设备恢复出厂设置，重新登录 Tapo 应用，然后将设备重新添加到 Tapo 应用。
- 针对摄像头，在 Tapo 应用中禁用并重新启用 **设置** > **高级设置** > **摄像头账户** 选项。
- 针对摄像头，在 Tapo 应用中重置 **设置** > **高级设置** > **摄像头账户** 凭据。

### 不可用的实体

某些实体如果已从集成中移除，可能会显示为不可用。

#### 总能耗传感器

此实体仅由较旧的 kasa 设备报告。
目前，Tapo 设备和较新的 Kasa 设备不报告总能耗，不过在 2024.6 版本期间曾短暂地错误地将当日能耗报告为“总能耗”。如果此实体在较新的 Kasa 或 Tapo 设备上显示为不可用，您可以放心地删除它。

#### 有可用更新传感器

由于稳定性问题，此实体已从集成中移除，因为它会调用 TPLink 云 API 检查更新。它将在未来的版本中被新的更新实体取代，但如果您有一个以 `binary_sensor.` 开头、以 `update` 结尾的不可用实体 ID，您可以放心地删除它。

### 提交支持问题

为了使 TP-Link 集成的维护者能够妥善协助解决支持问题，请遵循以下指南：

- 向 [Home Assistant Core](https://github.com/home-assistant/core/issues) 提交问题。
- 尽可能填写问题模板中的所有字段。
- 如果适用，列出从上面的[设备连接故障排除](#device-connections)部分采取的所有步骤。
- 上传从 Home Assistant 首次启动到遇到错误期间的[调试日志](#enable-debug-logging)。

### 启用调试日志

要捕获 Home Assistant 首次启动时的调试日志，请更新 [`configuration.yaml`](/home-assistant/docs/configuration/) 使其如下所示：

```yaml
logger:
  default: warning  # This will already be present. Add the lines below.
  logs:
    homeassistant.components.tplink: debug
    kasa: debug
```

然后重启 Home Assistant，触发错误，并从 **设置** > **系统** > **日志** > **下载日志** 下载日志。

{% note %}
请记住在故障排除后禁用调试日志，以防止日志过度增长和影响性能。
{% endnote %}

## 示例

### 自动化创意

- 天黑时打开灯光，并通过语音命令再次关闭。
- 当您离开家时（通过地理围栏），关闭内部摄像头的隐私模式并开启移动侦测，回家时再切换回来。

{% include integrations/actions.md %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
