---
title: "获取图片 URL"
action: skoda.get_image_url
domain: skoda
response: required
description: "获取车辆渲染图片的 URL。"
---

**Škoda: Get image URL**（获取图片 URL）动作会获取您的车辆渲染图片的 URL。

此动作会返回[响应数据](#response-data)，并且不会对您的车辆进行任何更改。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

{% include actions/ui_header.md %}

要在自动化或脚本中获取图片 URL：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create**（创建）来新建一个。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加一个触发器。脚本不需要触发器。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **Škoda: Get image URL**。
6. 选择您想要获取图片的 **Vehicle**（车辆）。
7. 在 **Response variable**（响应变量）字段中，输入一个名称来存储结果，例如 `vehicle_image`。
8. 选择 **Save**（保存）。

### 用户界面中的选项

{% options_ui %}
Vehicle:
  description: 要获取其渲染图片 URL 的车辆。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `skoda.get_image_url`：

{% example %}
action: |
  action: skoda.get_image_url
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
  response_variable: vehicle_image
{% endexample %}

这会获取车辆的渲染图片 URL，并将响应存储在 `vehicle_image` 变量中。

将 `YOUR_CONFIG_ENTRY_ID` 替换为您车辆的配置条目 ID。要找到它，请在用户界面的动作编辑器中选择该车辆，然后切换到 YAML 模式。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要获取其渲染图片 URL 的车辆的配置条目 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个包含 `url` 的响应，渲染图片可以从该 URL 获取。

```yaml
url: "https://www.example.com/vehicle/render.png"
```

如果来自 Škoda API 的最新车辆数据不包含渲染图片，该动作将失败并报错。如果车辆的集成条目未加载，该动作也会失败。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
