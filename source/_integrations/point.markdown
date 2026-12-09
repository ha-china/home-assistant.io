---
description: 将 Minut Point 集成到 Home Assistant 的说明。
ha_release: 0.83
ha_domain: point
related:
  - docs: /integrations/application_credentials/
    title: 应用程序凭据
---

Point 网关可实现与 [Minut Point](https://minut.com/) 的集成。


## 前提条件

在将该集成添加到 Home Assistant 之前，您需要获取 Minut Point 的应用程序凭据。

1. 前往 [API-client | Minut](https://web.minut.com/settings/api-clients) 仪表盘并**创建客户端**：

   - 为您的客户端输入一个**名称**（这只是一个标识符）。
   - 在**重定向 URI** 字段中输入 `https://my.home-assistant.io/redirect/oauth`。
2. 获取新客户端的 **ClientID** 和 **ClientSecret**，并将其保存在安全的地方。在 Home Assistant 中完成集成设置时需要用到它们。

<div class='note'>

如果您是 Kickstarter 支持者，您需要发送电子邮件至 hello@minut.com 以获取 **ClientID** 和 **ClientSecret**。别忘了说明**重定向 URI** 应为 `https://my.home-assistant.io/redirect/oauth`。

</div>

{% include integrations/config_flow.md %}

## 设备类型

该集成支持 Home Assistant 中的以下设备类型：
  - [警报器](#alarm)
  - [二进制传感器](#binary-sensor)
  - [传感器](#sensor)

{% note %}
Point 只是偶尔处于活动状态，因此[传感器](#sensor)大约每小时才更新一次。不过，[二进制传感器](#binary-sensor)通过[云端推送](/home-assistant/blog/2016/02/12/classifying-the-internet-of-things/#cloud-pushing-new-state)进行更新，因此变化几乎是即时的。
{% endnote %}

## 警报器

在 Point 移动应用程序中配置的每个住宅都会显示为一个单独的警报控制面板。这些面板允许对 Point 住宅警报系统进行**布防**和**撤防**。

{% note %}
Point 仅支持布防/撤防操作，因此仅实现了 `Arm Away`（离家布防）。
{% endnote %}

## 二进制传感器

每个 Point 会暴露以下二进制传感器：

- **alarm**：`On` 表示识别到警报声，`Off` 表示正常
- **battery**：`On` 表示电量低，`Off` 表示正常
- **button_press**：`On` 表示按钮被按下，`Off` 表示正常
- **cold**：`On` 表示寒冷，`Off` 表示正常
- **connectivity**：`On` 表示已连接，`Off` 表示已断开
- **dry**：`On` 表示过于干燥，`Off` 表示正常
- **glass**：`On` 表示检测到玻璃破碎的声音，`Off` 表示正常
- **heat**：`On` 表示炎热，`Off` 表示正常
- **light**：`On` 表示检测到光线，`Off` 表示无光线
- **moisture**：`On` 表示检测到湿气（潮湿），`Off` 表示无湿气（干燥）
- **motion**：`On` 表示检测到移动，`Off` 表示无移动
- **noise**：`On` 表示检测到噪音，`Off` 表示噪音水平已恢复正常
- **sound**：`On` 表示检测到声音，`Off` 表示无声音（安静）
- **tamper**：`On` 表示 Point 被移除，`Off` 表示正常
- **tamper_old**：`On` 表示 Point 被移除或安装，`Off` 表示正常（仅部分“旧”设备支持）

{% note %}
二进制传感器 **button_press**、**sound** 和 **tamper** 会短暂切换为 `On`，然后又切换回 `Off`。
{% endnote %}

### 自动化示例

以下示例展示了如何为 **button_press** 二进制传感器实现一个自动化。

```yaml
# Example configuration.yaml Automation entry
automation:
  alias: "Point button press"
  triggers:
  - trigger: state
    entity_id: binary_sensor.point_button_press  # Change this accordingly
    to: "on"
  actions:
  - action: persistent_notification.create
    data:
      title: Point button press
      message: Point button was pressed.
```

### Webhook 事件

以[二进制传感器](#binary-sensor)形式显示的事件会作为 webhook 发送到 Home Assistant，其 `event_type` 设置为 `point_webhook_received`。下面是一个使用此类 webhook 的示例，请注意 `trigger.event.data.event.device_id`，它对应发送该事件的 Point 设备的 ID。

```yaml
# Example configuration.yaml Automation entry
automation:
  alias: "Point button press (webhook)"
  triggers:
  - trigger: event
    event_type: point_webhook_received
    event_data: {}
  conditions:
    - condition: template
      value_template: "{{ trigger.event.data.event.type == 'short_button_press' }}"
  actions:
  - action: persistent_notification.create
    data:
      title: Point button press (webhook)
      message: "Button press on Point {{ trigger.event.data.event.device_id }}"
```

## 传感器

每个 Point 会暴露以下传感器：

- **temperature**：温度，单位为 °C。
- **humidity**：空气湿度百分比。
- **sound_level**：声级，单位为 dBA
