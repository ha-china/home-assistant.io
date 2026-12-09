---
title: "清除图像"
action: ai_task.clear_images
domain: ai_task
description: "删除由 AI 任务生成的图像。"
related_actions:
  - ai_task.generate_image
---

**清除图像** 动作会删除 [生成图像](/home-assistant/actions/ai_task.generate_image/) 动作保存在媒体目录中的图像。Home Assistant 从不自行删除这些图像，因此它们会持续占用磁盘空间。使用此动作可删除全部图像，或仅删除早于指定天数的图像。

此动作只能由管理员使用。

{% include actions/ui_header.md %}

要从自动化或脚本中清除图像：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开已有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分中，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **AI 任务：清除图像**。
6. 可选：将 **早于** 设置为要保留的天数。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Older than:
  description: 仅删除早于指定天数的图像，范围为 1 到 3650 天。例如，值为 30 会保留过去 30 天内生成的图像。如果省略，则删除所有生成的图像。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `ai_task.clear_images`。此示例删除早于 30 天的图像：

{% example %}
action: |
  action: ai_task.clear_images
  data:
    days: 30
{% endexample %}

### YAML 中的选项

{% options_yaml %}
days:
  description: 仅删除早于指定天数的图像，范围为 1 到 3650 天。例如，值为 30 会保留过去 30 天内生成的图像。如果省略，则删除所有生成的图像。
  required: false
  type: integer
{% endoptions_yaml %}

## 须知

- 图像的年龄从生成时开始计算。查看图像不会使其变新。
- AI 任务图像文件夹（媒体目录中的 `ai_task/image`）中的每个文件都会被删除，因此不要在那里存放你自己的文件。媒体目录中的其他文件不会受影响。
- 为了让文件夹保持较小，可从自动化中调用此动作并传入 `days`，例如每周一次。

{% include actions/stuck.md %}

{% include actions/related.md %}
