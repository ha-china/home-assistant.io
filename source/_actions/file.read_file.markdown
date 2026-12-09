---
title: "读取文件"
action: file.read_file
domain: file
response: required
description: "读取一个文件并在响应中返回其内容。"
---

使用此动作读取 JSON 或 YAML 文件，并在响应变量中返回其解析后的内容，例如加载由另一个自动化或外部程序保存的数据。

{% include actions/ui_header.md %}

### 前提条件

- 您需要管理员权限才能运行此动作。
- 文件路径必须添加到 {% term "`configuration.yaml`" %} 中的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

要在自动化或脚本中读取文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **File: Read file**。
6. 输入 **File name**，并选择与您的文件匹配的 **File encoding**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
File name:
  description: 要读取的文件的名称。路径必须位于您允许的外部目录列表中。
  required: true
File encoding:
  description: 文件的编码。选择 JSON 或 YAML。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `file.read_file`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: file.read_file
  data:
    file_name: "/config/www/myfile.json"
    file_encoding: JSON
  response_variable: file_content
{% endexample %}

这会读取 `myfile.json` 并将响应存储在 `file_content` 变量中。解析后的文件内容位于 `file_content.data` 中。

### YAML 中的选项

{% options_yaml %}
file_name:
  description: 要读取的文件的名称。路径必须位于您允许的外部目录列表中。
  required: true
  type: string
file_encoding:
  description: 文件的编码。选择 JSON 或 YAML。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个 `data` 字段，其中包含文件的解析内容。例如，读取一个包含以下 JSON 内容的文件：

```json
{
  "latitude": 32.87336,
  "longitude": -117.22743,
  "gps_accuracy": 1.2
}
```

将返回以下响应：

```yaml
data:
  latitude: 32.87336
  longitude: -117.22743
  gps_accuracy: 1.2
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
