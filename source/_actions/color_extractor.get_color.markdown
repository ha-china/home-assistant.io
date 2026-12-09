---
title: "获取主色调"
action: color_extractor.get_color
domain: color_extractor
response: required
description: "返回通过 URL 或文件路径提供的图像中的主色调 RGB 颜色。"
related_actions:
  - color_extractor.turn_on
---

**ColorExtractor: Get predominant color** 动作从图像中提取主色调，并将其作为响应数据返回。与 [Turn on](/home-assistant/actions/color_extractor.turn_on/) 不同，此动作不会改变任何灯光。它只报告颜色，因此您可以随意使用结果，例如设置另一盏灯、存储它，或驱动另一个动作。

要在后续步骤中使用返回的颜色，请将其存储在响应变量中。此动作不针对实体（entity）。相反，您需要以 Web URL 或运行 Home Assistant 的系统上的文件路径的形式提供图像。

## 前提条件

在使用此动作之前，请确保将所有外部 URL 添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls)，并将所有本地文件路径添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作将无法访问图像并返回错误。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中获取主色调：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ColorExtractor: Get predominant color**。
6. 输入 **Image URL** 或 **Image path**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Image URL:
  description: 要从中提取颜色的图像的 URL。该 URL 必须在 `allowlist_external_urls` 中被允许。不能与图像路径同时使用。
  required: false
Image path:
  description: 要从中提取颜色的图像的完整系统路径。该路径必须在 `allowlist_external_dirs` 中被允许。不能与图像 URL 同时使用。
  required: false
{% endoptions_ui %}

请提供图像 URL 或图像路径之一。在同一次动作调用中不能同时使用两者。

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `color_extractor.get_color`。一个基本示例如下：

{% example %}
action: |
  action: color_extractor.get_color
  data:
    color_extract_url: "https://www.example.com/images/logo.png"
  response_variable: extracted_color
{% endexample %}

这将提取主色调并将其存储在 `extracted_color` 响应变量中。

### YAML 中的选项

{% options_yaml %}
color_extract_url:
  description: >
    要从中提取颜色的图像的 URL。该 URL 必须在
    `allowlist_external_urls` 中被允许。不能与 `color_extract_path` 同时使用。
  required: false
  type: string
color_extract_path:
  description: >
    要从中提取颜色的图像的完整系统路径。该路径
    必须在 `allowlist_external_dirs` 中被允许。不能与
    `color_extract_url` 同时使用。
  required: false
  type: string
{% endoptions_yaml %}

请提供 `color_extract_url` 或 `color_extract_path` 之一。这两个选项互斥，不能同时使用。

## 响应数据

{% include actions/response.md %}

响应数据是一个包含单个 `color` 字段的映射。它以三个 RGB 值的列表形式保存主色调，每个值范围为 0 到 255，例如 `[255, 128, 0]`。

## 注意事项

- 请确保将所有外部 URL 添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls)，并将所有本地文件路径添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作将无法访问图像并返回错误。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
