---
description: 将 Netatmo 集成接入 Home Assistant 的说明。
ha_release: '0.20'
ha_domain: netatmo
---

[Netatmo](https://www.netatmo.com/) 是 Legrand 集团旗下的智能家居品牌，生产家用互联设备，包括气象站、室内外摄像头、可视门铃、智能恒温器和暖气阀、空气质量监测仪，以及 Legrand 和 BTicino 的电气产品，如开关、调光器和电源插头。

**Netatmo** {% term integration %} 将这些设备连接到 Home Assistant，让您可以将 Netatmo 产品与智能家居的其他部分一起监控和控制。它与 Netatmo 的云服务通信，因此需要有效的互联网连接和 Netatmo 账户。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [摄像头](#camera)
- [温控](#climate)
- [卷帘](#cover)
- [风扇](#fan)
- [灯](#light)
- [传感器](#sensor)
- [开关](#switch)
- [Webhook 事件](#webhook-events)

## 前提条件

在设置该集成之前，请确保您具备以下条件：

- 一个 Netatmo 账户。如果您还没有，请在 Netatmo 应用或 [Netatmo 网站](https://www.netatmo.com/)上创建一个，并先在其中添加您的设备。
- 至少一台已在 Netatmo 应用中设置并正常工作的 Netatmo 设备。
- 有效的互联网连接。该集成与 Netatmo 的云服务通信，因此您的设备需要能够通过您的 Netatmo 账户访问。

要通过 [webhook 事件](#webhook-events)接收即时更新，您的 Home Assistant 实例需要能够从互联网访问。这是可选的，但为了获得最佳响应速度，建议进行此设置。有关设置要求和限制，请参阅 [Webhook 事件](#webhook-events)。

{% include integrations/config_flow.md %}

### 集成的额外配置

Netatmo 公共气象站的配置可从前端进行。进入 Netatmo 集成并按下“CONFIGURE”，然后为新区域设置“Area name”。

在对话框中，可以创建、编辑和删除公共天气传感器。每个区域必须设置一个唯一的名称，以及要覆盖的区域，以及是否显示平均值、最大值或最小值。

要编辑现有区域，请输入其名称并按照对话框操作。

默认情况下，开合实体（entity）的 *device class*（例如 `door`、`window`）会显示为与 Netatmo 配置最匹配的选项。当 Home Assistant 中没有匹配的设备类别时，您可以手动更改其图标（例如为 `furniture` 使用 `mdi:cupboard`），以更好地匹配实际设备。

## 二进制传感器

二进制传感器平台显示 [Netatmo 智能家居气象站](https://www.netatmo.com/smart-weather-station)的连接实体。
它还将 [Netatmo 智能门窗传感器](https://www.netatmo.com/smart-door-and-window-sensors)暴露为 *开合*（opening）二进制传感器（打开/关闭），并提供额外的连接实体。

## 按钮

`netatmo` 按钮平台支持将兼容的卷帘移动到首选位置。
并非所有卷帘都支持此功能，我们无法自动判断该能力，因此这些实体[默认被禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 摄像头

`netatmo` 摄像头平台使用 [Netatmo 智能室内摄像头](https://www.netatmo.com/smart-indoor-camera)、[室外摄像头](https://www.netatmo.com/smart-outdoor-camera)和 [Netatmo 智能可视门铃](https://www.netatmo.com/smart-video-doorbell)提供的信息。该集成允许您查看摄像头创建的当前实时画面（例外：可视门铃）。

门铃目前不支持 Home Assistant Link 模式（在集成中配置）。请使用 [Netatmo 开发者账户](#development--testing-with-your-own-client-id)。请注意：如果您已经创建了 Netatmo 集成，则必须按照上一个链接中的说明将其删除，并使用 Netatmo 开发者账户重新配置。之后您将看到一个带有摄像头传感器的智能门铃设备。

## 温控

`netatmo` 温控器平台使用 [Netatmo 智能恒温器](https://www.netatmo.com/product/energy/thermostat)、[智能调节恒温器](https://www.netatmo.com/smart-modulating-thermostat)和 [Netatmo 智能暖气阀](https://www.netatmo.com/additional-smart-radiator-valve)提供的信息。该集成允许您查看当前温度并控制设定点。

## 卷帘

`netatmo` 卷帘平台支持 Bubendorff 卷帘。

## 风扇

`netatmo` 风扇平台支持 Legrand 集中通风控制。

## 灯

`netatmo` 灯平台使用 [Netatmo 智能室外摄像头](https://www.netatmo.com/smart-outdoor-camera)提供的信息，并且需要有效的 webhook。该集成允许您打开/关闭泛光灯。
它还支持 Legrand/BTicino 调光器。

## 传感器

`netatmo` 传感器平台使用 [Netatmo 智能家居气象站](https://www.netatmo.com/smart-weather-station)、
[Netatmo 智能室内空气质量监测仪](https://www.netatmo.com/smart-indoor-air-quality-monitor)设备或 [Netatmo 公共气象站](https://weathermap.netatmo.com/)提供的信息。

## 开关

`netatmo` 开关平台支持 Legrand/BTicino 开关和电源插头。

{% include integrations/actions.md %}

## Webhook 事件

Netatmo 后端通过 webhook 向 Home Assistant 发送即时事件，从而提升大多数设备的响应速度，但 [Netatmo 智能家居气象站](https://www.netatmo.com/smart-weather-station)、
[Netatmo 智能室内空气质量监测仪](https://www.netatmo.com/smart-indoor-air-quality-monitor)或 [Netatmo 公共气象站](https://weathermap.netatmo.com/)除外。

{% warning %}
Netatmo webhook 事件在 Home Assistant Link 下存在已知问题。
因此建议使用[独立的开发者账户](#development--testing-with-your-own-client-id)。
{% endwarning %}

为了能够接收来自 [Netatmo](https://www.netatmo.com/) 的事件，您的 Home Assistant 实例需要能够通过端口 `443` 从网络访问。为此，您可以使用您的 Nabu Casa 账户，或例如 Duck DNS（[Home Assistant 说明](/home-assistant/addons/duckdns/)）。您还需要在 Home Assistant [配置](/home-assistant/integrations/homeassistant/#allowlist_external_urls)中设置外部 URL。

来自 Netatmo 的事件将作为事件在 Home Assistant 中可用，并以 `netatmo_event` 触发，同时附带其数据。您可以使用这些事件来触发自动化。

您可以在 [Netatmo 官方 API 文档](https://dev.netatmo.com/apidocumentation/security#events)中找到可用的事件类型。

示例：

```yaml
# Example automation for webhooks based Netatmo events
- alias: "Netatmo event example"
  description: "Count all events pushed by the Netatmo API"
  triggers:
    - trigger: event
      event_type: netatmo_event
  actions:
    - action: counter.increment
      entity_id: counter.event_counter
```

示例：

```yaml
# Example automation for Netatmo Welcome
- alias: "Motion at home"
  description: "Motion detected at home"
  triggers:
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: movement
  actions:
    - action: persistent_notification.create
      data:
        message: >
          {{ trigger.event.data["data"]["message"] }}  
          at {{ trigger.event.data["data"]["home_name"] }}
        title: "Netatmo event"
```

示例：

```yaml
# Example automation for Netatmo Presence
- alias: "Motion at home"
  description: "Motion detected at home"
  triggers:
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: human # other possible types: animal, vehicle
  actions:
    - action: persistent_notification.create
      data:
        message: >
          {{ trigger.event.data["data"]["message"] }}  
          at {{ trigger.event.data["data"]["home_name"] }}
        title: Netatmo event
```

示例：

```yaml
# Example automation
- alias: "Door or window open or movement"
  description: "Notifies which door or window is open or was moved"
  triggers:
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: tag_open
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: tag_big_move
    - trigger: event
      event_type: netatmo_event
      event_data:
        type: tag_small_move
  actions:
    - action: persistent_notification.create
      data:
        message: >
          {{ trigger.event.data["data"]["message"] }}
        title: "Netatmo event"
```

## 设备触发器

除了原始的 [webhook 事件](#webhook-events)之外，Netatmo 集成还提供可在自动化编辑器中选择的设备触发器。
前往 {% my automations title="**Settings** > **Automations & scenes**" %}，创建或打开一个自动化，然后选择 **Add trigger** > **Device**。
这些触发器封装了受支持设备的底层 `netatmo_event` 类型。

以下设备触发器可用：

- **Smart Indoor Camera**
  - 检测到移动
  - 检测到人
  - 检测到有人离开
  - 检测到警报
- **Smart Outdoor Camera**
  - 检测到室外事件
  - 检测到人
  - 检测到动物
  - 检测到车辆
- **Smart Thermostat** 和 **Smart Valve**
  - 手动设置了目标温度
  - 已恢复其日程
  - 切换到“{subtype}”（subtype：Schedule、Frost guard 或 Away）

## 使用您自己的客户端 ID 进行开发/测试

要使用您自己的开发凭据启用 Netatmo 集成，您必须在 [Netatmo 开发者页面](https://dev.netatmo.com/)上声明一个新应用。

使用您常规 Netatmo 账户的用户名和密码登录。

{% important %}
在您的 Netatmo 应用配置中，不要输入“redirect URI”或“webhook URI”。“webhook URI”会由该集成根据 Home Assistant [配置](/home-assistant/integrations/homeassistant/#editing-the-general-settings-in-yaml)中设置的外部 URL 自动注册。
{% endimportant %}

有关如何配置 *Client ID* 和 *Client Secret* 的说明，请参阅[应用凭据](/home-assistant/integrations/application_credentials)，然后通过集成页面启用 Netatmo。

菜单：**Settings** > **Devices & services**。

点击 `+` 号添加集成，然后点击 **Netatmo**。
完成配置流程后，Netatmo 集成即可使用。

在此过程中，您需要选择新的应用凭据名称。

## 故障排除

### 接收事件

要确认您的 Home Assistant 实例正在通过 webhook 接收事件，您可以在 {% my tools_events title="**Settings** > **Tools** > **Events**" %} 中监听 `netatmo_event`。

### 灯

如果灯显示为不可用，则 webhook 很可能已被 Netatmo 封禁。要解决此问题，请前往 [Netatmo 开发者页面](https://dev.netatmo.com/)解封您的 webhook，然后重新加载该集成。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
