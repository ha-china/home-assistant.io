---
title: "获取当前位置"
action: roborock.get_vacuum_current_position
domain: roborock
response: required
description: "获取 Roborock 扫地机器人的当前位置。"
related_actions:
  - roborock.set_vacuum_goto_position
  - roborock.set_vacuum_zoned_cleaning
  - roborock.get_maps
---

使用此动作获取 Roborock 扫地机器人的当前位置（以 X 和 Y 坐标表示）。

此动作不会移动扫地机器人。

{% include actions/ui_header.md %}

要从自动化或脚本中获取扫地机器人的当前位置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标](#targets)），选择您要获取其位置的 Roborock 扫地机器人。
6. 在该目标显示的动作中，在 **Roborock** 下，选择 **Get current position**。
7. 选择 **Save**。

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `roborock.get_vacuum_current_position`。一个基本示例如下：

{% example %}
action: |
  action: roborock.get_vacuum_current_position
  target:
    entity_id: vacuum.roborock_s7
  response_variable: vacuum_position
{% endexample %}

此动作在 YAML 中没有其他选项。

{% include actions/targets.md domain="vacuum" %}

## 响应数据

{% include actions/response.md %}

此动作返回扫地机器人的 X 和 Y 坐标，以实体 ID 为键：

```yaml
vacuum.roborock_s7:
  x: 28081
  y: 25168
```

## 温馨提示

- 这是一个用于诊断的云端调用，不适合用于自动化。频繁请求可能导致速率限制。

{% include actions/stuck.md %}

{% include actions/related.md %}
