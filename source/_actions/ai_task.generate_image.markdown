---
title: "生成图像"
action: ai_task.generate_image
domain: ai_task
response: required
description: "使用 AI 根据一组指令生成图像。"
related_actions:
  - ai_task.generate_data
  - ai_task.clear_images
---

**生成图像**动作使用 AI 根据一组指令生成图像，并将结果信息作为响应数据返回。生成的图像还会保存到第一个媒体目录中，因此您可以通过[媒体源（Media source）](/home-assistant/integrations/media_source/)集成浏览它。

此动作不支持目标。您只需描述图像，并可选择在哪个 AI 任务实体（entity）上运行。如果不指定实体，则使用首选的 AI 任务实体。

{% include actions/ui_header.md %}

要在自动化或脚本中生成图像：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择**生成图像**。
6. 输入**任务名称**和**指令**，并根据需要设置选项。
7. 在**响应变量**字段中，输入一个名称来存储结果，例如 `generated_image`。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Task name:
  description: 用于标识任务类型的名称，例如“平面图”或“天气可视化”。
  required: true
Instructions:
  description: 说明要生成图像的具体指令。
  required: true
Entity ID:
    description: 用于生成图像的 AI 任务实体。此实体必须支持图像生成。
    required: true
Attachments:
  description: 供 AI 作为参考使用的附件文件列表。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ai_task.generate_image`。一个基本示例如下：

{% example %}
action: |
  action: ai_task.generate_image
  data:
    task_name: "weather visualization"
    instructions: "New York when the weather is sunny"
  response_variable: generated_image
{% endexample %}

这会生成图像并将结果存储在 `generated_image` 响应变量中。

### YAML 中的选项

{% options_yaml %}
task_name:
  description: 用于标识任务类型的名称，例如“平面图”或“天气可视化”。
  required: true
  type: string
instructions:
  description: 说明要生成图像的具体指令。
  required: true
  type: string
entity_id:
  description: >
    用于运行任务的 AI 任务实体。未提供时，将使用首选的 AI
    任务实体。
  required: false
  type: string
attachments:
  description: >
    供 AI 作为参考使用的附件文件列表。每个附件都是
    [媒体选择器（Media selector）](/home-assistant/docs/blueprint/selectors/#media-selector)的输出。
  required: false
  type: list
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应数据是一个包含以下字段的映射：

- `media_source_id`：生成图像的[媒体源（Media source）](/home-assistant/integrations/media_source/)内容 ID。
- `url`：生成图像的 URL，不包含主机部分。该 URL 仅在一小时内有效。
- `revised_prompt`：图像模型实际使用的提示词。某些模型会重写指令以添加更多细节或上下文。
- `model`：用于生成图像的图像模型。
- `mime_type`：图像的 MIME 类型。
- `width`：图像宽度。
- `height`：图像高度。
- `conversation_id`：用于该任务的对话 ID。

## 温馨提示

图像保存在第一个媒体目录中，可以通过[媒体源（Media source）](/home-assistant/integrations/media_source/)集成浏览。文件使用 `{date}_{time}_{sanitized_task_name}.{ext}` 格式命名，例如 `2025-01-19_123456_home-security-camera.png`。

Home Assistant 不会自行删除这些图像。要移除旧图像，请使用[清除图像](/home-assistant/actions/ai_task.clear_images/)动作。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
