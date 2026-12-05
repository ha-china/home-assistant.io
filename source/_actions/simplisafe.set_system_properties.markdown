---
title: "设置系统属性"
action: simplisafe.set_system_properties
domain: simplisafe
description: "为 SimpliSafe 系统设置一个或多个属性。"
related_actions:
  - simplisafe.set_pin
  - simplisafe.remove_pin
---

**SimpliSafe: Set system properties**（设置系统属性）动作可更改 SimpliSafe 基站的设置，例如警报响起时长、布防进入和撤防延迟、门铃和语音提示音量，以及系统布防时基站指示灯是否亮起。

您只需提供想要更改的属性。未提供的属性将保持其当前值。这非常适合根据一天中的时间调整系统，例如白天使用较长的进入延迟，夜间使用较短的进入延迟。

{% include actions/ui_header.md %}

要从自动化或脚本中更改系统属性：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **SimpliSafe: Set system properties**。
6. 选择 **System**，然后设置您想要更改的属性。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
System:
  description: 要设置属性的 SimpliSafe 系统。
  required: true
Alarm duration:
  description: 警报触发后的持续时长（秒）（30 到 480）。
  required: false
Alarm volume:
  description: 警报触发时的音量级别。可选 `off`、`low`、`medium` 或 `high`。
  required: false
Chime volume:
  description: 门铃的音量级别。可选 `off`、`low`、`medium` 或 `high`。
  required: false
Entry delay away:
  description: 在离家布防状态下进入时的触发延迟时长（秒）（30 到 255）。
  required: false
Entry delay home:
  description: 在在家布防状态下进入时的触发延迟时长（秒）（0 到 255）。
  required: false
Exit delay away:
  description: 在离家布防状态下离开时的触发延迟时长（秒）（45 到 255）。
  required: false
Exit delay home:
  description: 在在家布防状态下离开时的触发延迟时长（秒）（0 到 255）。
  required: false
Light:
  description: 系统布防时基站指示灯是否亮起。
  required: false
Voice prompt volume:
  description: 语音提示的音量级别。可选 `off`、`low`、`medium` 或 `high`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `simplisafe.set_system_properties`。一个基本示例如下：

{% example %}
action: |
  action: simplisafe.set_system_properties
  data:
    device_id: a1b2c3d4e5f6
    alarm_duration: 120
    chime_volume: "high"
{% endexample %}

这会将所选系统的警报时长设置为 120 秒，并将门铃音量设置为高。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要设置属性的 SimpliSafe 系统。
  required: true
  type: string
alarm_duration:
  description: >
    警报触发后的持续时长（秒）（30 到 480）。
  required: false
  type: integer
alarm_volume:
  description: >
    警报触发时的音量级别。可选 `off`、`low`、
    `medium` 或 `high`。
  required: false
  type: string
chime_volume:
  description: >
    门铃的音量级别。可选 `off`、`low`、`medium`
    或 `high`。
  required: false
  type: string
entry_delay_away:
  description: >
    在离家布防状态下进入时的触发延迟时长（秒）（30 到 255）。
  required: false
  type: integer
entry_delay_home:
  description: >
    在在家布防状态下进入时的触发延迟时长（秒）（0 到 255）。
  required: false
  type: integer
exit_delay_away:
  description: >
    在离家布防状态下离开时的触发延迟时长（秒）（45 到 255）。
  required: false
  type: integer
exit_delay_home:
  description: >
    在在家布防状态下离开时的触发延迟时长（秒）（0 到 255）。
  required: false
  type: integer
light:
  description: >
    系统布防时基站指示灯是否亮起。
  required: false
  type: boolean
  default: true
voice_prompt_volume:
  description: >
    语音提示的音量级别。可选 `off`、`low`、
    `medium` 或 `high`。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
