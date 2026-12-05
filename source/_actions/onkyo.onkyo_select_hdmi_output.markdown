---
title: 选择 HDMI 输出
action: media_player.onkyo_select_hdmi_output
domain: onkyo
description: "切换 Onkyo、Integra 或 Pioneer 功放上正在使用的 HDMI 输出。"
---

**选择 HDMI 输出**（Select HDMI output）动作会切换 Onkyo、Integra 或 Pioneer 功放上正在使用的 HDMI 输出（或输出组合）。您可以用它将画面发送到主电视、副输出上的投影仪，或同时发送到两者。

可用的输出代码取决于您的具体型号，因此您可能需要尝试几个才能找到正确的代码。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**（When）部分添加触发器。脚本不需要触发器。
4. 在**然后执行**（Then do）部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Onkyo: 选择 HDMI 输出**。
6. 设置功放实体以及您想要的 HDMI 输出代码。
7. 选择**保存**。

此动作不支持目标（target）。在用户界面中，您可以在**实体**字段中选择功放。

### 用户界面中的选项

{% options_ui %}
Entity:
  description: 您要控制的功放的媒体播放器实体。您可以提供多个。
HDMI output:
  description: "要切换到的输出代码。可选值：no、analog、yes、out、out-sub、sub、hdbaset 或 both。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.onkyo_select_hdmi_output`。一个基本示例如下：

{% example %}
action: |
  action: media_player.onkyo_select_hdmi_output
  data:
    entity_id: media_player.onkyo
    hdmi_output: out-sub
{% endexample %}

这会将画面发送到副 HDMI 输出。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 您要控制的功放的媒体播放器实体（一个或多个）。
  required: true
  type: string
hdmi_output:
  description: "要切换到的输出代码。可选值：no、analog、yes、out、out-sub、sub、hdbaset 或 both。"
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 可用的输出代码因型号而异。例如，在 TX-NR676E 上，`out` 选择主输出，`out-sub` 选择副输出，`sub` 选择两者。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
