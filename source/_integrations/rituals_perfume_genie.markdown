---
description: 有关如何在 Home Assistant 中集成 Rituals Perfume Genie 香薰机的说明。
ha_release: 2021.3
ha_domain: rituals_perfume_genie
---

**Rituals Perfume Genie** {% term integration "integration 集成" %} 让您可以从 Home Assistant 控制和监控您的 [Rituals](https://www.rituals.com/) 香薰机。

Perfume Genie 是一款智能香薰机。一旦将其连接到您的家庭 Wi-Fi 并关联到您的 Rituals 账户，此集成即可将其接入 Home Assistant。您可以启动和停止香薰、设置扩散量，并随时关注香薰芯和电池状态，而无需打开 Rituals 应用。

这为跟随您一天节奏的香氛体验打开了大门。想象一下：晚上您走进家门时香薰机缓缓启动，就寝时自动减弱，香薰芯不足时向您发送温和提醒。由于所有控制功能都可供您的自动化使用，您的家可以自行营造氛围。

## 支持的设备

此集成支持以下设备：

- Rituals Perfume Genie
- Rituals Perfume Genie 第二代
- Rituals Perfume Genie 第三代

## 前提条件

在设置此集成之前，请确保您已具备：

- 一个 Rituals 账户。
- 已在 Rituals 移动应用中设置好您的 Perfume Genie，并将其连接到您的 Wi-Fi 网络。
- 您 Rituals 账户的电子邮箱地址和密码。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: "您 Rituals 账户的电子邮箱地址。"
Password:
  description: "您 Rituals 账户的密码。"
{% endconfiguration_basic %}

## 支持的功能

您 Rituals 账户中的每台香薰机都会作为设备添加到 Home Assistant，并带有下述实体。当您稍后向 Rituals 账户添加香薰机时，它会在几分钟内显示在 Home Assistant 中。当您从账户中移除一台香薰机时，其设备也会从 Home Assistant 中移除。

{% note %}
您看到的实体取决于您的型号。电池和充电实体仅出现在电池供电型号上。在电源供电型号上，**房间大小**控件默认处于[禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。如果您想使用它，可以从实体设置中将其开启。
{% endnote %}

### 开关

- **香薰机**：香薰机的主开关。打开它开始扩散香氛，关闭它停止扩散。此开关使用您香薰机的名称。
- **待机 LED**：打开或关闭香薰机待机时显示的灯光，例如避免它在夜间照亮卧室。在支持的香薰机上可用。

### 数字

- **香薰用量**：设置香氛的扩散量，范围为 1（最淡）到 3（最浓）。

### 选择

- **房间大小**：告知香薰机房间的大小（以平方米为单位），以便它根据空间调整香氛节奏。您可以选择 15、30、60 或 100。

### 二元传感器

- **香薰芯**：显示香薰机中是否插入了香薰芯。
- **充电中**：显示香薰机的电池是否正在充电。仅在电池供电型号上可用。

### 传感器

- **电池**：剩余电量，以百分比表示。仅在电池供电型号上可用。
- **余量**：当前香薰芯剩余量的估计值，以百分比表示。没有测量数据时为未知。
- **香薰**：香薰机中当前香薰芯的名称。未插入香薰芯时为未知。
- **Wi-Fi 信号**：香薰机 Wi-Fi 连接的强度，以百分比表示。此传感器默认禁用。如果您想使用它，可以从实体设置中将其开启。

### 更新

- **固件**：显示香薰机运行的固件以及 Rituals 提供的最新固件，并允许您安装该更新。当 Rituals 为其固件版本编号时，版本号会包含该编号，例如 `5.4 (127)`。

Rituals 不会报告固件更新的进度。Home Assistant 会将更新显示为进行中，直到香薰机报告新固件，最长可达 30 分钟。

## 示例

以下示例展示了如何在 Home Assistant 自动化中使用 Rituals Perfume Genie 集成。它是您构建自己创意的起点。

### 在特定时间打开香薰机

此自动化每天晚上 18:00 启动香氛。

```yaml
automation:
  - alias: "Start fragrance in evening"
    triggers:
      - trigger: time
        at: "18:00:00"
    actions:
      - action: switch.turn_on
        target:
          entity_id: switch.rituals_perfume_genie_diffuser
```

## 数据更新

Home Assistant 会{% term polling "polling 轮询" %}您的 Rituals 账户以获取更新。Rituals 限制了其服务的使用频率，因此并非所有内容都以相同的频率更新：

- 香薰机的状态（例如是否开启、香薰用量和房间大小）每 5 分钟更新一次。您账户中的所有香薰机会同时更新。
- 电池、充电中、香薰和 Wi-Fi 信号传感器每小时更新一次。只有已启用的传感器才会更新，因此禁用不使用的传感器可以节省请求次数。
- 余量每天更新一次，此外当每小时更新发现不同的香薰芯时也会更新。

## 已知限制

- 此集成依赖于 Rituals 云服务。如果您的互联网连接或 Rituals 服务不可用，Home Assistant 将无法读取或控制您的香薰机。
- 电池和充电实体仅在电池供电型号上可用。

## 故障排除

### 身份验证失败或香薰机停止更新

#### 症状：“需要重新身份验证”或实体显示为不可用

一段时间后，Home Assistant 无法再访问您的 Rituals 账户，或者系统要求您重新登录。

##### 解决方案

1. 确认您可以使用相同的电子邮箱地址和密码登录 Rituals 移动应用。
2. 如果您最近更改了 Rituals 密码，请在 Home Assistant 提示您重新进行身份验证时输入新密码。
3. 在 Rituals 应用中检查香薰机是否已通电并连接到您的 Wi-Fi 网络。

### 香薰机未出现在 Home Assistant 中

如果您的某台香薰机没有出现：

1. 打开 Rituals 移动应用，确认该香薰机已注册到您的账户且处于在线状态。
2. 确保香薰机已连接到您的 Wi-Fi 网络。
3. 等待几分钟。Home Assistant 每 5 分钟检查一次您的 Rituals 账户以获取新香薰机。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
