---
title: "获取所有修复问题：issues"
function_name: "issues"
description: "返回 Home Assistant 中所有当前的修复问题，包括已忽略的问题。"
available_as:
  - function
category: repairs
return_type: dict
limited: true
requires_hass: true
since: "2024.6"
related_functions:
  - issue
---

`issues` 模板函数返回 Home Assistant 中所有当前的修复问题。修复问题是 Home Assistant 检测到并标记为需要你注意的问题，例如已弃用的集成、配置错误或需要手动干预的设备。结果是一个字典，其中每个键都是一个 `(domain, issue_id)` 元组，每个值都是包含该问题详细信息的字典。

这对于构建用于监控 Home Assistant 安装健康状况的仪表盘卡片或 {% term automations %} 很有用。例如，你可能想在仪表盘上显示修复问题的数量，在新问题出现时发送 {% term notification %}，或创建一个模板传感器来跟踪是否有任何修复问题在等待你处理。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ issues() | length }}'
type: integer
output: "3"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
issues() -> dict[tuple[str, str], dict[str, Any]]
```

### 函数参数

此函数不接受任何参数。它会返回所有当前的修复问题。

## 了解修复问题

修复问题由 {% term integrations %} 在检测到需要你注意的问题时创建。此函数返回你在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 中看到的相同问题，包括你已忽略的问题。每个问题都包含以下键：

- `domain`：创建该问题的集成。
- `issue_id`：该问题在所属域内的唯一标识符。
- `created`：问题首次出现的时间，为 ISO 8601 时间戳字符串。
- `dismissed_version`：你忽略该问题时所处的 Home Assistant 版本；如果你尚未忽略它，则为 `None`。
- `config_entry_id`：提出该问题的集成条目的 ID；如果该问题未关联到条目，则为 `None`。
- `is_persistent`：Home Assistant 是否会在重启后保留该问题。

大多数问题不是持久性的。只有持久性问题（其中 `is_persistent` 为 `true`）还包含诸如 `severity`、`translation_key`、`translation_placeholders`、`learn_more_url` 和 `breaks_in_ha_version` 之类的详细信息。当 `severity` 存在时，其值为 `critical`、`error` 或 `warning`。Repairs 页面会为每个问题显示严重级别，但模板只能获取持久性问题的 `severity`。

{% example %}
template: |
  {% for issue in issues().values() %}
    {{ issue.domain }}: {{ issue.issue_id }}
  {% endfor %}
title: 列出所有问题
type: string
output: |
  backup: automatic_backup_failed
  zwave_js: invalid_server_version
{% endexample %}

## 注意事项

- 返回一个以 `(domain, issue_id)` 元组为键的字典，而不是普通列表。
- 你已忽略的问题也会包含在内。已忽略的问题具有 `dismissed_version`，因此如果你只关心尚未忽略的问题，请按该键进行过滤。
- 来自你已禁用的集成条目的问题不会包含在内。
- 诸如 `severity` 之类的详细信息仅适用于持久性问题，因此按 `severity` 过滤会跳过大多数问题。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 统计所有问题

在仪表盘上显示修复问题的总数，包括你已忽略的问题。

{% example %}
template: |
  {% set all_issues = issues() %}
  {{ all_issues | length }} repair issue{{ "s" if all_issues | length != 1 }}
type: string
output: "3 repair issues"
{% endexample %}

### 跳过已忽略的问题

仅统计你尚未忽略的问题。

{% example %}
template: |
  {% set open_issues = issues().values()
    | rejectattr("dismissed_version") | list %}
  {% if open_issues | length > 0 %}
    {{ open_issues | length }} open issue{{ "s" if open_issues | length != 1 }}
  {% else %}
    All clear
  {% endif %}
title: 跳过已忽略的问题
type: string
output: "2 open issues"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
