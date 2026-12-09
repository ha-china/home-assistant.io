---
description: 使用红外发射器控制 BenQ 投影仪的集成，并可通过红外接收器跟随投影仪自带的遥控器。
ha_release: '2026.12'
ha_domain: benq_projector_infrared
related:
  - docs: /integrations/infrared/
    title: 红外集成
---

**BenQ Projector Infrared** {% term integration %} 集成允许你使用之前在 Home Assistant 中配置的任意红外发射器来控制 BenQ 投影仪。

你可以在设置过程中选择性地添加一个红外接收器。当接收器捕获到投影仪自带遥控器发出的命令时，该集成会更新媒体播放器以保持一致。例如，用遥控器打开投影仪后，Home Assistant 中的媒体播放器会更新为**开启**状态。

由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到投影仪，但没有反馈通道来确认当前状态。因此该集成使用假定状态。

## 使用场景

- 开始看电影时，打开投影仪并切换到正确的输入源。
- 当你关闭家庭影院的其他设备，或所有人都离开家时，关闭投影仪。
- 继续使用投影仪自带的遥控器。有了红外接收器，媒体播放器会跟随你用遥控器所做的更改。

## 支持的设备

该集成使用 BenQ 投影仪维修手册中代码列表里的 IR 码，并结合从多款 BenQ 家庭影院和商用投影仪遥控器捕获的代码。BenQ 投影仪共享同一个 IR 地址（BenQ 称之为自定义代码 0x30），因此大多数 BenQ 投影仪预计都能正常工作。

并非每台投影仪都支持所有命令。例如，大多数家庭影院投影仪只有 HDMI 输入，而较旧的和商用投影仪还有 PC、分量、视频和 S-Video 输入。

如果你拥有的 BenQ 投影仪使用的代码未被本集成覆盖，你可以通过[提交 issue](https://github.com/home-assistant/core/issues) 并附上从遥控器捕获的 IR 信号来提供帮助。

## 前提条件

{% include integrations/infrared_controlled.md %}

要发送命令，你需要一个红外发射器，其位置应使红外 LED 能够照射到投影仪的 IR 窗口。许多 BenQ 投影仪在前面和后面都有 IR 窗口。

要跟随投影仪自带的遥控器，你可以选择性地设置一个红外接收器，其位置应能够捕获遥控器发出的命令。接收器可以在使用遥控器时保持媒体播放器同步，但从 Home Assistant 控制投影仪并不需要它。

例如，你可以使用一个 ESPHome 设备，将 IR LED 对准投影仪来发送命令，并使用 IR 接收器模块来捕获遥控器的命令。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Infrared emitter:
  description: 用于向投影仪发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好 IR 发射器的实体。
Infrared receiver:
  description: 用于捕获投影仪自带遥控器命令的可选红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好 IR 接收器的实体。
{% endconfiguration_basic %}

你可以为每个红外发射器添加一台投影仪。

{% include integrations/option_flow.md %}

{% configuration_basic %}
Warm-up time:
  description: 投影仪开机后忽略命令的时长（秒）。在此期间发送的命令会被拒绝。默认为 60 秒。
Cool-down time:
  description: 投影仪关机后忽略命令的时长（秒）。在此期间发送的命令会被拒绝。默认为 60 秒。
{% endconfiguration_basic %}

请将这些设置调整为与你的投影仪匹配。更改选项后，集成会重新加载。

## 支持的功能

### 实体

每台投影仪会有一个媒体播放器实体。

#### 媒体播放器

- **支持的功能**：开启、关闭、音量增大、音量减小、静音和选择信号源。
- **信号源**：HDMI 1、HDMI 2、PC 1、PC 2、Component 1、Component 2、Video 1、Video 2、S-Video 1、S-Video 2、DVI-D 和 USB reader。
- 最后选择的信号源和电源状态会在 Home Assistant 重启后被记住。

### 关闭

BenQ 投影仪只有在关闭命令被第二次确认后才会关闭。当你从 Home Assistant 关闭投影仪时，集成会间隔一秒发送两次关闭命令。

### 预热和冷却

在开机或关机后，BenQ 投影仪在预热或冷却期间会忽略所有命令。在此期间，集成会拒绝来自 Home Assistant 的命令而不是发送它们，并显示一条错误信息，说明还剩多少秒。你可以在[选项](#options)中更改这两个时间。

预热或冷却在电源状态改变时开始，无论你是从 Home Assistant 还是通过接收器用遥控器开关投影仪。对已经开机的投影仪发送开机命令不会重新开始预热。

## 数据更新

该集成不会{% term polling "polling 轮询" %}投影仪。发送命令后，它会更新媒体播放器以反映预期的结果。

如果你配置了红外接收器，当接收器捕获到投影仪遥控器的命令时，集成也会更新假定状态：

- **开启**：将媒体播放器设置为开启。
- **关闭**：在第二次按下后将媒体播放器设置为关闭，与投影仪要求你确认的方式相同。如果第二次按下没有在大约四秒内发生，第一次按下会被忽略，就像投影仪的确认提示消失一样。在期间按下任何其他按键也会取消它。
- **输入键**，例如 **HDMI 1**：设置信号源。
- **Source**：此键会循环切换输入源，因此集成无法知道选择了哪个输入。它会清除信号源。

其他按键以及其他遥控器的命令不会改变状态。在预热或冷却期间捕获的命令会被忽略，因为投影仪也会忽略它们。

## BenQ Projector Infrared 自动化示例

这个集成的真正威力在于将投影仪与家庭影院的其他设备结合使用。
以下是一些帮助你入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：打开投影仪并选择输入源

此自动化会在你的流媒体盒子开机时打开投影仪，等待投影仪预热完成，然后切换到 HDMI 1。

要在自动化编辑器中创建此自动化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并选择**创建自动化** > **创建新自动化**。
2. 在**当**下，为你的流媒体盒子的媒体播放器实体添加一个**状态**触发器，并将**到**设置为**开启**。
3. 在**那么执行**下，添加**打开媒体播放器**动作，并选择 BenQ 投影仪作为目标。
4. 添加一个 1 分钟的**等待时间流逝（延迟）**动作，这与默认的预热时间相匹配。在预热结束前发送的命令会被拒绝。
5. 添加**选择媒体播放器信号源**动作，选择 BenQ 投影仪作为目标，并将**信号源**设置为 **HDMI 1**。
6. 保存自动化。

{% details "打开投影仪并选择 HDMI 1 的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the projector with the streaming box"
  triggers:
    - trigger: state
      entity_id: media_player.living_room_streaming_box
      to: "on"
  actions:
    - action: media_player.turn_on
      target:
        entity_id: media_player.benq_projector
    - delay:
        minutes: 1
    - action: media_player.select_source
      target:
        entity_id: media_player.benq_projector
      data:
        source: hdmi_1
{% endexample %}

{% enddetails %}

## 已知限制

- 该集成使用假定状态，这意味着 Home Assistant 无法读取投影仪的实际状态。没有红外接收器时，用遥控器或投影仪上的按钮所做的更改不会反映在 Home Assistant 中。有接收器时，只会跟随遥控器，接收器漏掉的命令仍会导致状态偏差。
- 预热和冷却时间是在选项中设置的估计值。集成无法检测投影仪何时就绪。
- 进行中的预热或冷却不会在 Home Assistant 重启后被记住。
- 音量控制仅支持步进调节；无法设置绝对音量级别。
- BenQ 投影仪只有一个静音切换键，没有单独的静音开和静音关命令。静音和取消静音都发送切换命令，且不跟踪静音状态。
- 所有 BenQ 投影仪都响应相同的 IR 码。如果多台 BenQ 投影仪都能看到红外发射器，它们都会响应。
- 一些商用投影仪只有一个电源键，按两次也会关闭投影仪。有接收器时，集成仅将该键视为**开启**。

## 故障排除

{% details "投影仪没有响应" %}

### 症状：投影仪对命令没有响应

从 Home Assistant 发送的命令无法打开或关闭投影仪，或无法更改其输入源或音量。

#### 描述

红外信号可能没有到达投影仪。

#### 解决方案

确保红外发射器对准投影仪的某个 IR 窗口，并且两者之间没有任何东西阻挡。有关更多步骤，请参阅[设备对命令没有响应](/home-assistant/connectivity/infrared/#the-device-does-not-respond-to-commands)。

{% enddetails %}

{% details "由于投影仪正在预热或冷却，命令被拒绝" %}

### 症状：命令因预热或冷却错误而被拒绝

Home Assistant 显示一条错误信息，说明投影仪接受命令前还剩多少秒。

#### 描述

投影仪在开机或关机后会有一段时间忽略命令，因此集成会在该期间拒绝命令。

#### 解决方案

1. 等待错误信息中的时间过去后再试。
2. 在自动化中，在打开或关闭投影仪后添加延迟。
3. 如果你的投影仪比集成预期的更早或更晚就绪，请在[选项](#options)中更改预热和冷却时间。

{% enddetails %}

{% details "投影仪无法关闭" %}

### 症状：投影仪无法关闭

Home Assistant 发送了关闭命令，但投影仪保持开启或显示确认提示。

#### 描述

投影仪只有在两个关闭命令都到达时才会关闭。如果投影仪仍显示确认提示，则第二个命令可能被漏掉了。

#### 解决方案

检查红外发射器是否能够可靠地到达投影仪，例如将其移近或调整角度。

{% enddetails %}

{% details "遥控器的命令不会更新媒体播放器" %}

### 症状：按下投影仪的遥控器不会更新媒体播放器

投影仪可以用遥控器开关机，但 Home Assistant 中的媒体播放器没有变化。

#### 描述

只有在设置了红外接收器并且接收器能够拾取遥控器信号时，集成才能跟随遥控器。在预热或冷却期间捕获的命令会被忽略。

#### 解决方案

1. 确保你在设置过程中选择了红外接收器。
2. 检查按下遥控器按钮时红外接收器实体是否更新。如果没有，请参阅[红外接收器无法拾取信号](/home-assistant/connectivity/infrared/#an-infrared-receiver-does-not-pick-up-signals)。
3. 请记住，在预热或冷却期间捕获的命令会被忽略。

{% enddetails %}

{% details "移除红外发射器或接收器后集成设置失败" %}

### 症状：集成设置失败

投影仪未设置，集成显示错误"The infrared emitter used by this BenQ projector no longer exists"或"The infrared receiver used by this BenQ projector no longer exists"。

#### 描述

投影仪使用的红外发射器或接收器已被移除，因此集成无法找到它。

#### 解决方案

移除投影仪，然后使用另一个发射器或接收器重新添加。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
