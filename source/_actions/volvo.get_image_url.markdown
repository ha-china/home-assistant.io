---
title: "获取图片 URL"
action: volvo.get_image_url
domain: volvo
response: required
description: "获取一个或多个车辆专属图片的 URL。"
---

**Volvo: Get image URL**（获取图片 URL）动作可从特定角度获取您车辆图片的 URL。您可以一次性请求所有可用图片，也可以选择一个或多个特定角度。

此动作会返回[响应数据](#response-data)，并且不会对您的车辆进行任何更改。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

{% include actions/ui_header.md %}

要在自动化或脚本中获取图片 URL：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create**（创建）以新建一个。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加触发器。脚本不需要触发器。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **Volvo: Get image URL**。
6. 选择您想要获取图片的车辆对应的 **Entry**（条目）。
7. 可选：在 **Images**（图片）中选择一个或多个图片角度。留空则获取所有图片。
8. 选择 **Save**（保存）。

### 用户界面中的选项

{% options_ui %}
Entry:
  description: 要获取图片的车辆。
  required: true
Images:
  description: 要获取的图片角度。留空则获取所有图片。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `volvo.get_image_url`：

{% example %}
action: |
  action: volvo.get_image_url
  data:
    entry: 01JVJ0RA387MWA938VE8HGXBMJ
    images:
      - exterior_front
      - interior
  response_variable: vehicle_images
{% endexample %}

这会获取车头外部和车内图片的 URL，并将响应存储在 `vehicle_images` 变量中。

### YAML 中的选项

{% options_yaml %}
entry:
  description: 要获取图片的车辆。
  required: true
  type: string
images:
  description: >
    要获取的图片角度。留空则获取所有图片。可从以下选项中选择一个或多个：
    `exterior_back`、`exterior_back_left`、`exterior_back_right`、
    `exterior_front`、`exterior_front_left`、`exterior_front_right`、
    `exterior_side_left`、`exterior_side_right` 或 `interior`。
  required: false
  type: list
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个包含 `images` 列表的响应。每个条目描述一张您的车辆可用的图片：

- `type`：图片的角度，例如 `exterior_front`。
- `url`：可获取该图片的 URL。

仅返回您的车辆实际存在的图片，因此列表可能比您请求的角度数量要短。

```yaml
images:
  - type: "exterior_front"
    url: "https://www.example.com/vehicle/exterior_front.png"
  - type: "interior"
    url: "https://www.example.com/vehicle/interior.png"
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
