---
description: 将 Alexa Devices 集成到 Home Assistant 的说明。
ha_release: '2025.6'
ha_domain: alexa_devices
---

**Alexa Devices** {% term integration %} 让您控制连接到 Amazon 账户的 Alexa 设备。

该集成提供已连接设备的信息，并支持控制主要功能。

## 支持的设备

Home Assistant 中支持以下设备系列：

- **Amazon Echo Auto**
- **Amazon Echo Dot**
- **Amazon Echo Flex**
- **Amazon Echo Glow**
- **Amazon Echo Plus**
- **Amazon Echo Show**
- **Amazon Fire TV Stick**
- **Amazon Fire Tablet**
- **Amazon Air Quality Monitor**
- **Amazon Smart Plug**
- **Amazon Smart Thermostat**
- 内置 Alexa 功能的**第三方设备**。

{% warning %}

该集成需要使用身份验证应用（例如 Microsoft Authenticator）进行多因素身份验证。要启用 MFA，请在您的 Amazon 账户设置中选择 **Login & Security** > **2-step verification** > **Backup methods** > **Add new app**。有关更多信息，请参阅 [Amazon 的文档](https://www.amazon.com/gp/help/customer/display.html?nodeId=G9MX9LXNWXFKMJYU)。

您必须确保已将身份验证器应用设置为 2FA 的首选方式。

{% endwarning %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
  username:
    description: 您 Amazon 账户的电子邮件地址。
  password:
    description: 您 Amazon 账户的密码。
  otp:
    description: 通过身份验证器应用获取的一次性密码。
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## 通知

该集成为支持通知的设备创建 **Speak** 和 **Announce** 通知实体。要让设备说出某些内容，请使用通用的 [`notify.send_message`](/home-assistant/integrations/notify/) 动作，并以其中一个实体为目标。

**Speak** 实体在设备上大声朗读您的消息。**Announce** 实体先播放 Alexa 通知提示音，然后朗读您的消息。

要发送消息，请以其中一个通知实体为目标，并将 **Message** 字段设置为您希望设备朗读的文本。

{% tip %}
向多个设备发送通知时，可能会因 Amazon 的速率限制而出现延迟。您可以通过向在 Alexa 中创建的扬声器组发送通知来避免此问题。
{% endtip %}

{% details "高级消息标记" %}

Amazon 提供了标记语言，不仅可以控制说什么，还可以控制如何说，以及添加暂停和播放某些音频片段等额外选项。相关详情参见 [Amazon 的文档](https://developer.amazon.com/en-US/docs/alexa/custom-skills/speech-synthesis-markup-language-ssml-reference.html)，其中有大量示例（只需将 `<speak>` 和 `</speak>` 元素之间的所有内容传入动作的 `message` 参数即可）。

音频文件必须满足特定的大小、位速率和采样率标准，并且必须通过 HTTPS 提供（有关完整详情，请参阅[文档](https://developer.amazon.com/en-US/docs/alexa/custom-skills/speech-synthesis-markup-language-ssml-reference.html#audio)）。这些限制使其适用于文本和音效，但您无法通过这种方式播放音乐。

Amazon 提供了一组[可使用的音效](https://developer.amazon.com/en-US/docs/alexa/custom-skills/ask-soundlibrary.html)，其中包含该片段所需的标记。

{% enddetails %}

## 传感器

当连接的设备公开相关信息时，该集成会创建传感器实体。并非每台设备都支持每种传感器。

### 闹钟、定时器和提醒传感器

所有支持 Alexa 的设备都有时间戳传感器，用于显示下一个计划闹钟、定时器和提醒及其标签。如果没有下一个计划事件，这些传感器将显示为不可用。

### 环境与设备传感器

- **温度**
- **照度**
- **Wi-Fi 和蓝牙连接**

#### Air Quality Monitor 传感器

- **颗粒物** - 10 μm 和 2.5 μm
- **一氧化碳**
- **挥发性有机化合物指数**
- **空气质量指数**

## 支持的功能

除了传感器之外，您还可以使用以下实体：

- **按钮** - 执行 Alexa 例程、重启设备
- **气候** - Amazon Smart Thermostat 的 HVAC 模式（制热、制冷、制热/制冷和关闭）、目标温度、制热/制冷模式下的目标温度范围，以及风扇模式（开启、自动和循环）
- **灯** - Echo Glow 的开/关、亮度、颜色以及作为效果的光效模式，例如 **Campfire** 或 **Disco**
- **媒体播放器** - 从多个来源播放音频/视频
- **通知** - Speak 和 Announce 通知
- **数字** - Amazon Smart Thermostat 上的亮度控制
- **选择** - 选择 Drop In 状态
- **开关** - 勿扰模式、Amazon Smart Plug、AQM LED
- **待办事项列表** - 购物、待办和自定义列表。

## 示例

### 到家时发送通知

```yaml
automation:
- alias: "Alexa Announce"
  id: "alexa_announce"
  triggers:
    - trigger: state
      entity_id: person.simone
      to: "home"
  actions:
    - action: notify.send_message
      data:
        message: Welcome home Simone
      target:
        entity_id: notify.echo_dot_living_room_announce
```

### 在通知中使用高级标记

```yaml
action: notify.send_message
data:
  message: >
    Hello, lets have some examples.
    <amazon:emotion name="excited" intensity="medium"> This is me being mildly excited! </amazon:emotion>
    The farmer's dog was called <say-as interpret-as='spell-out'>bingo</say-as>.
    <prosody pitch='high'> I can sing high </prosody> <prosody pitch='low'> and I can sing low </prosody>
target:
  entity_id: notify.study_dot_speak
```

```yaml
action: notify.send_message
data:
  message: >
    Stop! <break time='3s'/> Hammer Time. Watch out
    <audio src="soundbank://soundlibrary/scifi/amzn_sfx_scifi_laser_gun_battle_01"/>
    Shields up! <audio src="soundbank://soundlibrary/scifi/amzn_sfx_scifi_shields_up_01" />
    <amazon:effect name="whispered">
      <prosody rate="x-slow"><prosody volume="loud">Enough now</prosody></prosody>
    </amazon:effect>
target:
  entity_id: notify.study_dot_speak
```

### 创建“Last Called”传感器

该集成会为每台 Alexa 设备公开一个事件实体，用于记录语音交互。每次语音交互都会更新对应的事件实体，包含识别出的意图、所说的命令以及 Alexa 的回复等详细信息。当 Alexa 的 Voice ID 识别出说话者时，事件还会包含该人员的名字和类型（例如 `ADULT` 或 `CHILD`）。以下基于状态的模板传感器会跟踪最近接收到语音命令的 Alexa 设备，并公开相关实体和属性以供自动化使用。

{% details "模板传感器" %}

```yaml
# Example state-based configuration.yaml entry
template:
  - sensor:
    - name: Alexa Devices Last Called
      unique_id: alexa_devices_last_called
      state: >
        {% set timestamps =
          integration_entities('alexa_devices')
            | select('match', '^event\.')
            | select('has_value')
            | map('states')
            | list
        %}
        {{ (timestamps | sort | last) if timestamps else none }}
      attributes:
        event_entity: >
          {{
            integration_entities('alexa_devices')
              | select('match', '^event\.')
              | select('has_value')
              | select('is_state', this.state)
              | first
              | default(none)
          }}
      
        voice_command: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{
            state_attr(event_entity, 'voice_command')
            if event_entity else none
          }}
      
        voice_reply: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{
            state_attr(event_entity, 'voice_reply')
            if event_entity else none
          }}
      
        person_first_name: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{
            state_attr(event_entity, 'person_first_name')
            if event_entity else none
          }}
      
        person_type: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{
            state_attr(event_entity, 'person_type')
            if event_entity else none
          }}
      
        notify_announce: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {% set dev = device_id(event_entity) if event_entity else none %}
          {{
            device_entities(dev)
              | select('match', '^notify\..*_announce$')
              | first
              | default(none)
            if dev else none
          }}
      
        notify_speak: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {% set dev = device_id(event_entity) if event_entity else none %}
          {{
            device_entities(dev)
              | select('match', '^notify\..*_speak$')
              | first
              | default(none)
            if dev else none
          }}
      
        media_player: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {% set dev = device_id(event_entity) if event_entity else none %}
          {{
            device_entities(dev)
              | select('match', '^media_player\.')
              | first
              | default(none)
            if dev else none
          }}
      
        serial_number: >-
          {% set event_entity = this.attributes.get('event_entity') %}
          {% set dev = device_id(event_entity) if event_entity else none %}
          {% set identifiers = device_attr(dev, 'identifiers') if dev else none %}
          {{
            (identifiers | default([], true) | list | first | default([]) | last)
            | default(none)
          }}
      
        device_id: >
          {% set event_entity = this.attributes.get('event_entity') %}
          {{ device_id(event_entity) if event_entity else none }}
```
{% enddetails %}

此传感器会自动跟踪该集成中的所有 Alexa 设备，并且在添加、移除或重命名设备时无需任何更改。

#### 属性

该传感器将 `media_player`、`notify_speak`、`notify_announce`、`voice_command`、`voice_reply`、`person_first_name`、`person_type` 以及设备元数据 `device_id`、`serial_number` 和 `event_entity` 作为属性公开，以供自动化使用。只有当 Alexa 的 Voice ID 识别出说话者时，`person_first_name` 和 `person_type` 属性才会有值。

{% details "示例：回复最近使用的 Alexa 设备" %}

```yaml
automation:
  - alias: Notify using the last Alexa device
    triggers:
      - trigger: state
        entity_id: binary_sensor.motion
        to: "on"
    actions:
      - action: notify.send_message
        target:
          entity_id: >
            {{ state_attr('sensor.alexa_devices_last_called', 'notify_speak') }}
        data:
          message: Motion detected
```
{% enddetails %}

## 数据更新

该集成结合使用实时推送事件和 {% term polling polling %} Amazon 来获取数据。它在启动时检查新设备，之后每 24 小时检查一次。

在可能的情况下，更新会在 Amazon 发送更新后立即应用，但以下实体默认通过 {% term polling polling %} 每五分钟更新一次：

- 通信设置
- 连接状态
- HVAC 主加热、制冷和风扇阶段
- 照度
- 运动传感器

## 已知限制

- 该集成需要使用身份验证应用（例如 Microsoft Authenticator）进行多因素身份验证。要启用 MFA，请在您的 Amazon 账户设置中选择 **Login & Security** > **2-step verification** > **Backup methods** > **Add new app**。有关更多信息，请参阅 [Amazon 的文档](https://www.amazon.com/gp/help/customer/display.html?nodeId=G9MX9LXNWXFKMJYU)。
- 扬声器组上的媒体播放不一致。如果您在扬声器组和组内某台设备之间切换媒体播放，可能会导致显示错误的媒体项目。
- 如果配置的账户关联到 Alexa Household，提醒可能不会添加到传感器。
- 恒温器无法在同一个动作中同时更改其 HVAC 模式和目标温度。要同时更改两者，请使用两个动作：先设置 HVAC 模式，再设置温度。
- 恒温器不会报告其当前是加热还是制冷。
- 您可能会在日志中看到 `Failed to refresh communications settings` 警告。这些警告由 Amazon 的速率限制连接导致，原因正在调查中。发生这种情况时，通信、Drop In 和通知设置可能已过时。这些设置很少更改，因此您可以安全地忽略这些警告。

## 故障排查

### 无法设置

#### 症状：“CannotAuthenticate”

##### 描述

在尝试设置该集成时，您会在日志中看到 `MFA OTP code not found on login page` 或 `Cannot find "auth-mfa-otpcode" in html source`。这意味着身份验证详情不正确。

##### 解决方法

请确保：

- 您使用的是正确的凭据。这些是您用于登录 Alexa 应用和 Amazon 购物网站的凭据。
- 您的账户已设置为使用基于应用的 2FA。
- 您的账户未设置为通过短信接收 2FA 代码。

要测试这一点，请在隐私浏览器窗口中打开您当地的 Amazon 购物网站并登录。检查是否提示您输入身份验证器应用中的 OTP 代码，以及您是否能成功登录。

### 传感器未更新

#### 症状：数据过时或未更新

某些传感器（尤其是照度和运动传感器）显示过时数据。

##### 描述

Amazon 有时仅在检测到该传感器在 Alexa 中被使用时才发送传感器更新。

##### 解决方法

要解决此问题，请在 Alexa 应用中创建一个在检测到有人活动时触发的例程。该例程不需要任何动作。这会启用该功能并确保传感器更新。有关更多信息，请参阅 [Amazon 的文档](https://www.amazon.com/gp/help/customer/display.html?nodeId=GSR22RYDWS3KBUYW)。

### 传感器不可用

#### 症状：“Too many requests”

您会在日志中看到类似以下内容的消息：

- `Error retrieving devices state: Too many requests for path ['listEndpoints']`
- `Error retrieving data: CannotRetrieveData('Request failed: Bad Request')`
- `Failed to obtain notification data. Timers and alarms have not been updated`
- `Failed to refresh communications settings for device XXXXXX, used cached values.`

##### 描述

这是因为 Amazon 施加了速率限制。我们正在努力减少这些错误。

## 移除集成

该集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
