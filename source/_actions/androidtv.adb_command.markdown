---
title: "ADB 命令"
action: androidtv.adb_command
domain: androidtv
response: optional
description: "向 Android 或 Fire TV 设备发送按键命令或 ADB shell 命令。"
related_actions:
  - androidtv.learn_sendevent
  - androidtv.download
  - androidtv.upload
---

使用此动作向你的 Android 或 Fire TV 设备发送按键命令（例如 `HOME` 或 `UP`）或原始 ADB shell 命令。如果该命令返回任何输出，输出会作为动作响应返回，存储在媒体播放器实体的 `adb_response` 属性中，并以 info 级别记录到日志。

{% include actions/ui_header.md %}

要从自动化或脚本中发送命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你要设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在别的对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要控制的 Android 或 Fire TV 设备。
6. 从该目标显示的动作中，选择 **ADB command**。
7. 输入你要发送的 **Command**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Command:
  description: 按键命令（例如 `HOME`）或 ADB shell 命令。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `androidtv.adb_command`。一个基本示例如下：

{% example %}
action: |
  action: androidtv.adb_command
  target:
    entity_id: media_player.fire_tv_living_room
  data:
    command: HOME
{% endexample %}

这会向 `media_player.fire_tv_living_room` 发送 `HOME` 按键命令。

### YAML 中的选项

{% options_yaml %}
command:
  description: 按键命令（例如 `HOME`）或 ADB shell 命令。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 响应数据

{% include actions/response.md %}

## 注意事项

- 按键命令包括 `POWER`、`SLEEP`、`HOME`、`UP`、`DOWN`、`LEFT`、`RIGHT`、`CENTER`、`BACK` 和 `MENU`。完整列表位于后端 [androidtv](https://github.com/JeffLIrion/python-androidtv) 包中。
- 使用特殊命令 `GET_PROPERTIES` 可检索 Home Assistant 用于确定设备状态的各种属性。结果会作为动作响应返回，存储在 `adb_response` 属性中，当你想要编写自己的自定义状态检测规则时会很有帮助。
- 当命令返回输出时，可以从 `adb_response` 属性中读取，例如使用 `{{ state_attr('media_player.fire_tv_living_room', 'adb_response') }}`。
- 通过 ADB 发送 `UP` 和 `HOME` 之类的按键命令可能较慢。要更快地发送它们，请使用[了解 sendevent](/home-assistant/actions/androidtv.learn_sendevent/) 将按钮按下转换为更快的 `sendevent` 命令。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在就寝时间关闭电视

发送 `SLEEP` 命令，让设备按计划进入睡眠状态。

- **触发器**：时间
  - **在时间**：`23:00`
- **动作**：Android Debug Bridge: ADB command
  - **目标**：Living room Fire TV
  - **Command**：`SLEEP`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Put the Fire TV to sleep at bedtime"
    triggers:
      - trigger: time
        at: "23:00:00"
    actions:
      - action: androidtv.adb_command
        target:
          entity_id: media_player.fire_tv_living_room
        data:
          command: SLEEP
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
