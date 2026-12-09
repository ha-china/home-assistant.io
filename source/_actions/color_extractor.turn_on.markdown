---
title: "打开"
action: color_extractor.turn_on
domain: color_extractor
description: "将灯光设置为从 URL 或文件路径提供的图像中提取的主色调。"
related_actions:
  - color_extractor.get_color
---

**ColorExtractor: 打开** 动作会从图像中提取主色调，并打开一个或多个设置为该颜色的灯光。您可以通过网页 URL 或运行 Home Assistant 的系统上的文件路径提供图像，动作会选取最显著的颜色并将其应用为灯光的 RGB 颜色。

由于此动作随后会调用 [`light.turn_on`](/home-assistant/actions/light.turn_on/)，您还可以传入任何有效的 `light.turn_on` 选项，例如 `brightness_pct` 或 `transition`。`rgb_color` 会根据提取的颜色自动设置。

## 前提条件

在使用此动作之前，请确保将所有外部 URL 添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls)，并将所有本地文件路径添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作将无法访问图像并返回错误。

{% include actions/ui_header.md %}

要在自动化或脚本中使用提取的颜色打开灯光：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的区域、楼层、设备、标签或灯光实体。
6. 在该目标显示的动作中，在 **ColorExtractor** 下，选择 **打开**。
7. 输入 **图像 URL** 或 **图像路径**，并根据需要设置任何选项。
8. 选择 **保存**。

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

在 YAML 中，此动作称为 `color_extractor.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: color_extractor.turn_on
  target:
    entity_id: light.shelf_leds
  data:
    color_extract_url: "https://www.example.com/images/logo.png"
{% endexample %}

这会从图像中提取主色调，并将 `light.shelf_leds` 设置为该颜色后打开。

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

{% include actions/targets.md domain="light" %}

## 温馨提示

- 请确保将所有外部 URL 添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls)，并将所有本地文件路径添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。否则，动作将无法访问图像并返回错误。
- 您可以在使用此动作的同时传入任何 [`light.turn_on`](/home-assistant/actions/light.turn_on/) 选项，例如 `brightness_pct` 或 `transition`。RGB 颜色始终根据提取的颜色设置。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：让架子灯光与 Chromecast 专辑封面匹配

使用此自动化，当 Chromecast 上的专辑封面发生变化时，将您的架子灯光设置为专辑封面的主色调。

- **触发器**：状态改变
  - **实体**：Chromecast 媒体播放器
- **动作**：ColorExtractor: 打开
  - **目标**：架子灯光
  - **图像 URL**：Chromecast 专辑封面

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Chromecast to shelf lights"
    triggers:
      - trigger: state
        entity_id: media_player.chromecast
    actions:
      - action: color_extractor.turn_on
        target:
          entity_id: light.shelf_leds
        data:
          color_extract_url: "{{ state_attr('media_player.chromecast', 'entity_picture') }}"
          brightness_pct: 100
          transition: 5
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
