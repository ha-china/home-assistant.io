---
title: "设置主题"
action: frontend.set_theme
domain: frontend
description: "设置 Home Assistant 默认使用的主题。"
related_actions:
  - frontend.reload_themes
---

使用此动作设置 Home Assistant 默认使用的主题，可用于浅色模式，也可选择性地用于深色模式。一个常见用途是自动切换主题，例如晚上使用较暗的外观，白天使用较亮的外观。

在此处设置的主题会被保存，并在 Home Assistant 重启后恢复。如果有人在他们的[用户资料](/home-assistant/integrations/frontend/#applying-themes)中手动选择了主题，则该选择会覆盖此动作对该用户的效果。

{% include actions/ui_header.md %}

要从自动化或脚本中设置主题：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant frontend: Set theme**。
6. 选择要使用的 **主题**，以及可选的 **深色主题覆盖**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Theme:
  description: 默认使用的主题。选择 **default** 以使用标准的 Home Assistant 主题。
  required: false
Dark theme override:
  description: 深色模式下使用的主题。如果未设置深色覆盖，则深色模式也会使用浅色模式的主题。
  required: false
{% endoptions_ui %}

至少设置 **主题** 或 **深色主题覆盖** 中的一项。省略的任何选项都会保持其之前的值。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `frontend.set_theme`。一个基本示例如下：

{% example %}
action: |
  action: frontend.set_theme
  data:
    name: "default"
{% endexample %}

这会将默认的浅色模式主题恢复为标准的 Home Assistant 主题。

### YAML 中的选项

{% options_yaml %}
name:
  description: 默认使用的主题。使用 `default` 以使用标准的 Home Assistant 主题。
  required: false
  type: string
name_dark:
  description: 深色模式下使用的主题。使用 `none` 可移除深色模式覆盖，使深色模式也使用浅色模式的主题。
  required: false
  type: string
{% endoptions_yaml %}

您必须至少设置 `name` 或 `name_dark` 中的一项。省略的任何选项都会保持其之前的值。

## 了解更多

- 主题必须先安装并启用，然后才能设置。参见[定义主题](/home-assistant/integrations/frontend/#defining-themes)。
- 只有管理员才能运行此动作。
- 某人在自己的[用户资料](/home-assistant/integrations/frontend/#applying-themes)中选择的主题会覆盖此动作对该用户的效果，并应用于其所有设备。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间使用深色主题，白天使用浅色主题

在日落时切换到较暗的主题，在日出时切换回较亮的主题。

- **触发器**：日落
- **触发器**：日出
- **动作**：设置主题，为每个触发器选择相应的主题

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Day and night theme"
  triggers:
    - trigger: sun.sunset
      id: "night"
    - trigger: sun.sunrise
      id: "day"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "night"
          sequence:
            - action: frontend.set_theme
              data:
                name: "HA Dark"
        - conditions:
            - condition: trigger
              id: "day"
          sequence:
            - action: frontend.set_theme
              data:
                name: "HA Light"
{% endexample %}

{% enddetails %}

### 自动化：在启动时应用您偏好的浅色和深色主题

在 Home Assistant 每次启动时同时设置浅色模式主题和深色模式覆盖，使每个用户和设备都回退到您偏好的外观。

- **触发器**：Home Assistant
  - **事件**：启动
- **动作**：Home Assistant frontend: Set theme
  - **主题**：`HA Light`
  - **深色主题覆盖**：`HA Dark`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Apply preferred themes on startup"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: frontend.set_theme
      data:
        name: "HA Light"
        name_dark: "HA Dark"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
