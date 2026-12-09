---
title: "生成数据"
action: ai_task.generate_data
domain: ai_task
response: required
description: "使用 AI 运行一项生成数据的任务，例如文本或结构化输出。"
related_actions:
  - ai_task.evaluate
  - ai_task.generate_image
---

**生成数据** 动作使用 AI 运行一项生成数据的任务，并将结果作为响应数据返回。你提供一组指令，AI 任务实体会生成自由文本或结构化数据，你可以在其他地方使用它们，例如在模板传感器或通知中。

此动作不支持目标。相反，你描述任务，并可选择在哪个 AI 任务实体上运行它。当你省略实体时，将使用首选 AI 任务实体。

{% include actions/ui_header.md %}

要从自动化或脚本生成数据：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **生成数据**。
6. 输入 **任务名称** 和 **指令**，并设置你需要的任何选项。
7. 在 **响应变量** 字段中，输入一个名称来存储结果，例如 `generated_text`。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Task name:
  description: 用于标识任务类型的名称，例如“家庭摘要”或“警报通知”。
  required: true
Instructions:
  description: AI 在生成数据时要遵循的具体指令。
  required: true
Entity ID:
  description: 用于运行该任务的 AI 任务实体。留空时，将使用首选 AI 任务实体。
  required: false
Structured output:
  description: 设置后，AI 会返回包含你所定义字段的结构化数据。每个字段可以包含描述、选择器以及可选的必需属性。
  required: false
Attachments:
  description: 用于多模态 AI 分析的要附加的文件列表，例如摄像头快照。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `ai_task.generate_data`。一个基本示例如下所示：

{% example %}
action: |
  action: ai_task.generate_data
  data:
    task_name: "garage door left open comment"
    instructions: "Generate a funny notification that the garage door was left open"
  response_variable: generated_text
{% endexample %}

这会生成文本并将其存储在 `generated_text` 响应变量中。

### YAML 中的选项

{% options_yaml %}
task_name:
  description: 用于标识任务类型的名称，例如“家庭摘要”或“警报通知”。
  required: true
  type: string
instructions:
  description: AI 在生成数据时要遵循的具体指令。
  required: true
  type: string
entity_id:
  description: 用于运行该任务的 AI 任务实体。留空时，将使用首选 AI 任务实体。
  required: false
  type: string
structure:
  description: >
    设置后，AI 会返回包含你所定义字段的结构化数据。结构是一个映射，
    其中键是字段名称，值包含 `description`、`selector` 以及可选的
    `required` 属性。
  required: false
  type: map
attachments:
  description: >
    用于多模态 AI 分析的要附加的文件列表。每个附加项都是
    [媒体选择器](/home-assistant/docs/blueprint/selectors/#media-selector)的输出。
  required: false
  type: list
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应数据是一个包含以下字段的映射：

- `data`：生成的数据。这是自由文本，或者当你设置了 `structure` 选项时的结构化数据。
- `conversation_id`：用于该任务的对话的 ID。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
