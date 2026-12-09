---
description: 通过红外发射器控制 LED 红外灯，并通过红外接收器接收遥控器命令的集成。
ha_release: 2026.8
ha_domain: led_infrared
---

**LED Infrared** {% term integration %}（集成）可让您控制任何之前已在 Home Assistant 中配置好的红外发射器所对应的灯。如果您还配置了红外接收器，它也可以接收来自遥控器的命令，从而让您使用遥控器在 Home Assistant 中触发自动化。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到灯，但没有反馈通道来确认灯的当前状态。因此该集成使用假定状态。

## 如何使用该集成

设置完成后，您可以通过创建的灯实体从 Home Assistant 控制 LED 设备。使用它可以打开或关闭灯、调节亮度以及选择支持的效果。如果您配置了红外接收器，事件实体可让您通过遥控器触发自动化。

## 支持的设备

该集成支持许多使用通用红外遥控器的品牌和非品牌 LED 灯泡、灯具和 LED 灯带控制器。如果您的设备使用下面列出的遥控器之一，则它可能与此集成兼容。

{% details "44-key remote" %}

![44-key remote](/home-assistant/images/integrations/led_infrared/44-key.png)

{% enddetails %}

{% details "40-key remote" %}

![40-key remote](/home-assistant/images/integrations/led_infrared/40-key.png)

{% enddetails %}

{% details "24-key remote" %}

![24-key remote](/home-assistant/images/integrations/led_infrared/24-key.png)

{% enddetails %}

{% details "21-key remote" %}

![21-key remote](/home-assistant/images/integrations/led_infrared/21-key.png)

{% enddetails %}

{% details "13-key remote" %}

![13-key remote](/home-assistant/images/integrations/led_infrared/13-key.png)

{% enddetails %}

{% details "10-key remote" %}

![10-key remote](/home-assistant/images/integrations/led_infrared/10-key.png)

{% enddetails %}

## 前提条件

{% include integrations/infrared_controlled.md %}

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的灯。

{% include integrations/config_flow.md %}

选择与您的遥控器匹配的设备类型，然后选择一个红外发射器。

{% configuration_basic %}
Device type:
  description: LED 灯泡、灯具或控制器所使用的遥控器类型。
Infrared emitter:
  description: 用于向您的设备发送命令的红外发射器实体。这必须是由硬件集成（例如 ESPHome）提供的、且已设置好红外发射器的实体。
Infrared receiver:
  description: 用于接收遥控器命令的红外接收器实体。这必须是由硬件集成（例如 ESPHome）提供的、且已设置好红外接收器的实体。
{% endconfiguration_basic %}

## 支持的功能

**LED Infrared** 集成提供以下实体。

### 灯

配置红外发射器后会创建一个灯实体。

- **灯**
  - **描述**：表示 LED 设备，并允许使用红外（IR）命令对其进行控制。
  - **支持的功能**：打开、关闭以及选择效果。
  - **可用效果**：取决于所配置红外遥控器的功能。

### 按钮

- **亮度增加**
  - **描述**：将灯的亮度提高一档。
  - **适用于**：10 键遥控器、13 键遥控器、21 键遥控器、24 键遥控器、40 键遥控器、44 键遥控器

- **亮度降低**
  - **描述**：将灯的亮度降低一档。
  - **适用于**：10 键遥控器、13 键遥控器、21 键遥控器、24 键遥控器、40 键遥控器、44 键遥控器

- **定时器**
  - **描述**：启用定时器，在重复的 24 小时周期内，灯亮 6 小时、灭 18 小时。
  - **适用于**：13 键遥控器

- **定时器 2h**
  - **描述**：启用定时器，在重复的 24 小时周期内，灯亮 2 小时、灭 22 小时。
  - **适用于**：10 键遥控器

- **定时器 4h**
  - **描述**：启用定时器，在重复的 24 小时周期内，灯亮 4 小时、灭 20 小时。
  - **适用于**：10 键遥控器

- **定时器 6h**
  - **描述**：启用定时器，在重复的 24 小时周期内，灯亮 6 小时、灭 18 小时。
  - **适用于**：10 键遥控器

- **定时器 8h**
  - **描述**：启用定时器，在重复的 24 小时周期内，灯亮 8 小时、灭 16 小时。
  - **适用于**：10 键遥控器

- **加速**
  - **描述**：提高当前所选动态效果的速度。
  - **适用于**：40 键遥控器、44 键遥控器

- **减速**
  - **描述**：降低当前所选动态效果的速度。
  - **适用于**：40 键遥控器、44 键遥控器

- **白色亮度增加**
  - **描述**：将专用白色 LED 的亮度提高一档。
  - **适用于**：40 键遥控器

- **白色亮度降低**
  - **描述**：将专用白色 LED 的亮度降低一档。
  - **适用于**：40 键遥控器

- **白色开**
  - **描述**：打开专用白色 LED，而不影响 RGB LED。
  - **适用于**：40 键遥控器

- **白色关**
  - **描述**：关闭专用白色 LED，而不影响 RGB LED。
  - **适用于**：40 键遥控器

- **白色亮度 25%**
  - **描述**：将专用白色 LED 的亮度设置为 25%。
  - **适用于**：40 键遥控器

- **白色亮度 50%**
  - **描述**：将专用白色 LED 的亮度设置为 50%。
  - **适用于**：40 键遥控器

- **白色亮度 75%**
  - **描述**：将专用白色 LED 的亮度设置为 75%。
  - **适用于**：40 键遥控器

- **白色亮度 100%**
  - **描述**：将专用白色 LED 的亮度设置为 100%。
  - **适用于**：40 键遥控器

- **红色增加**
  - **描述**：将红色颜色通道的强度提高一档。
  - **适用于**：44 键遥控器

- **红色降低**
  - **描述**：将红色颜色通道的强度降低一档。
  - **适用于**：44 键遥控器

- **绿色增加**
  - **描述**：将绿色颜色通道的强度提高一档。
  - **适用于**：44 键遥控器

- **绿色降低**
  - **描述**：将绿色颜色通道的强度降低一档。
  - **适用于**：44 键遥控器

- **蓝色增加**
  - **描述**：将蓝色颜色通道的强度提高一档。
  - **适用于**：44 键遥控器

- **蓝色降低**
  - **描述**：将蓝色颜色通道的强度降低一档。
  - **适用于**：44 键遥控器

- **速度增加**
  - **描述**：提高当前活动效果的播放速度。
  - **适用于**：21 键遥控器

- **速度降低**
  - **描述**：降低当前活动效果的播放速度。
  - **适用于**：21 键遥控器

- **模式增加**
  - **描述**：切换到下一个效果。
  - **适用于**：21 键遥控器

- **模式降低**
  - **描述**：切换到上一个效果。
  - **适用于**：21 键遥控器

### 事件

配置红外接收器后会创建一个事件实体。每次接收到遥控器命令时它都会触发一个事件，因此您可以使用遥控器在 Home Assistant 中触发自动化。

- **接收到的命令**
  - **描述**：当从红外接收器解码出遥控器命令时触发。触发的事件类型与遥控器上按下的按钮相对应。
  - **事件类型**：取决于所配置红外遥控器的功能。
  - **备注**：仅处理所配置遥控器支持的命令。来自其他遥控器的信号将被忽略。

## LED Infrared 自动化示例

以下示例演示了如何自动化 LED Infrared 设备。有关更多自动化示例，请参阅灯平台的[动作参考](/home-assistant/integrations/light/#list-of-actions)。

{% include docs/paste_yaml_tip.md %}

### 自动化：夜间打开 LED 灯带

- **触发器**：日落
- **条件**：可选条件（如需要）
- **动作**：打开灯

{% details "YAML example for turning on LED strip at night" %}

{% example %}
automation: |
  alias: "Turn on the LEDs during the night"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.led_strip
{% endexample %}

{% enddetails %}

## 已知限制

该集成使用假定状态，这意味着 Home Assistant 无法读取灯的实际状态（例如，它是开还是关，或者当前亮度是多少）。

## 故障排除

如果您的 LED Infrared 设置未按预期工作，请首先确保红外发射器和接收器实体在 Home Assistant 中可用，并且您的红外硬件放置位置正确。如果您使用的是红外接收器，请验证您的遥控器是否正在发送 Home Assistant 可以检测到的信号。

某些遥控器可能与其他设备使用重叠的红外代码，这可能导致相同的代码被解释为不同的功能。如果您注意到异常行为，请尝试隔离该遥控器，或检查是否有其他红外设备正在使用类似的代码。

有关其他故障排除步骤和指导，请参阅[红外故障排除](/home-assistant/connectivity/infrared/#troubleshooting)部分。

如果您需要报告问题，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，然后重新加载该集成。重现问题后，禁用调试日志记录，并将自动下载的调试日志附加到您的报告中。

## 移除集成

该集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
