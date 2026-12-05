---
title: "选择声音输出"
action: webostv.select_sound_output
domain: webostv
response: optional
description: "更改 LG webOS 电视的当前声音输出。"
related_actions:
  - webostv.button
  - webostv.command
---

使用此动作来更改 LG webOS 电视的当前声音输出。当您想切换音频播放的位置时，例如从电视内置扬声器切换到已连接的回音壁，这个功能非常实用。

{% include actions/ui_header.md %}

要在自动化或脚本中更改声音输出：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LG webOS TV: Select sound output**。
6. 在 **Entity** 中，选择您想要控制的电视。
7. 设置您想要切换到的 **Sound output**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Sound output:
  description: 要切换到的声音输出的名称，例如 tv_speaker 或 external_speaker。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `webostv.select_sound_output`。一个基本示例如下：

{% example %}
action: |
  action: webostv.select_sound_output
  target:
    entity_id: media_player.lg_webos_tv
  data:
    sound_output: "external_speaker"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
sound_output:
  description: 要切换到的声音输出的名称，例如 tv_speaker 或 external_speaker。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" entity_type="LG webOS TV" %}

在界面中，此动作使用 **Entity** 字段而不是目标。在那里，您可以选择一台电视。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Edit in YAML**。

## 响应数据

{% include actions/response.md %}

响应包含来自电视的原始响应，用于确认更改。具体字段取决于您的电视。

## 温馨提示

- 可用的声音输出取决于您的电视及其连接的设备。常见值包括 `tv_speaker`、`external_speaker`、`external_optical`、`external_arc` 和 `headphone`。
- 您可以在媒体播放器实体的状态属性中查看当前的声音输出，位于 `sound_output` 下。

{% include actions/stuck.md %}

{% include actions/related.md %}
