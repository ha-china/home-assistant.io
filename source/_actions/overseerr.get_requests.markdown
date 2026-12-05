---
title: "获取请求"
action: overseerr.get_requests
domain: overseerr
response: required
description: "从 Seerr 检索媒体请求列表。"
---

**Seerr: Get requests** 动作从 Seerr 检索媒体请求列表。您可以按状态和发起请求的用户筛选结果，并选择返回结果的排序方式。

例如，您可以使用结果来提醒自己有待处理的请求。

{% include actions/ui_header.md %}

要在自动化或脚本中获取媒体请求：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Seerr: Get requests**。
6. 选择 **Seerr instance**，并根据需要设置 **Request status**、**Sort order** 和 **Requested by** 筛选条件。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `requests`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Seerr instance:
  description: 要从中获取请求的 Seerr 实例。
  required: true
Request status:
  description: "按状态筛选请求。可以是 approved、pending、available、processing、unavailable 或 failed 之一。"
Sort order:
  description: "按添加或修改日期对请求排序。"
Requested by:
  description: 按发起请求的用户 ID 筛选请求。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `overseerr.get_requests`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: overseerr.get_requests
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    status: pending
    sort_order: added
  response_variable: requests
{% endexample %}

这将获取待处理的媒体请求，并按添加日期排序。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要从中获取请求的 Seerr 实例。
  required: true
  type: string
status:
  description: "按状态筛选请求。可以是 approved、pending、available、processing、unavailable 或 failed 之一。"
  required: false
  type: string
sort_order:
  description: "按日期对请求排序。可以是 added 或 modified 之一。"
  required: false
  type: string
requested_by:
  description: 按发起请求的用户 ID 筛选请求。
  required: false
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `requests` 列表。每一项描述一个媒体请求，包括其状态、所涉及的媒体，以及发起请求和最后修改该请求的用户。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
