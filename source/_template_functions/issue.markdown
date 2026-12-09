---
title: "获取特定的修复问题：issue"
function_name: "issue"
description: "按集成域和问题 ID 返回特定修复问题；如果不存在，则返回 None。"
available_as:
  - function
  - filter
category: repairs
return_type: dict | None
limited: true
requires_hass: true
since: "2024.6"
related_functions:
  - issues
---

`issue` 模板函数按集成域和问题 ID 查找特定修复问题。修复问题是 Home Assistant 检测到并标记出来供你注意的问题。如果该问题存在，此函数会以字典形式返回该问题；如果未找到此类问题，则返回 `None`。

当你想要检查某个特定的已知问题当前是否存在时，这会很有用。例如，你可能想监控某个特定集成是否存在配置问题、在仪表盘上显示某个特定修复的状态，或仅当某个特定问题存在时才触发 {% term automation %}。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ issue("backup", "automatic_backup_failed") }}'
type: dict
output: "{'domain': 'backup', 'issue_id': 'automatic_backup_failed', 'dismissed_version': None, ...}"

---
filter: '{{ "backup" | issue("automatic_backup_failed") }}'
type: dict
output: "{'domain': 'backup', 'issue_id': 'automatic_backup_failed', 'dismissed_version': None, ...}"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
issue(
    domain: str,
    issue_id: str,
) -> dict[str, Any] | None
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
domain:
  description: >
    创建该问题的集成域（例如 `hue`、`zwave_js` 或 `mqtt`）。
  required: true
  type: string
issue_id:
  description: >
    该域中特定问题的唯一标识符。
  required: true
  type: string
{% endfunction_parameters %}

## 问题详情

每个返回的问题都包含以下键：

- `domain`：创建该问题的集成。
- `issue_id`：该问题在其域中的唯一标识符。
- `created`：问题首次出现的时间，采用 ISO 8601 时间戳字符串。
- `dismissed_version`：你忽略该问题时所处的 Home Assistant 版本；如果尚未忽略，则为 `None`。
- `config_entry_id`：提出该问题的集成条目 ID；如果该问题未关联条目，则为 `None`。
- `is_persistent`：Home Assistant 是否在重启后保留该问题。

大多数问题不是持久性的。只有持久性问题（`is_persistent` 为 `true`）才会额外包含 `severity`、`translation_key`、`translation_placeholders`、`learn_more_url` 和 `breaks_in_ha_version` 等详细信息。当存在 `severity` 时，其值为 `critical`、`error` 或 `warning`。{% my repairs title="**Settings** > **System** > **Repairs**" %} 会为每个问题显示严重性，但模板仅对持久性问题提供 `severity`。

## 检查问题是否存在

由于未找到问题时该函数返回 `None`，因此可以直接在条件中使用它。

{% example %}
template: |
  {% if issue("backup", "automatic_backup_failed") %}
    Backup issue found
  {% else %}
    No backup issue
  {% endif %}
title: 检查特定问题
type: string
output: "Backup issue found"
{% endexample %}

## 注意事项

- 当问题不存在时返回 `None`，因此像 `if issue(...)` 这样的检查可直接生效。
- 你忽略的问题也会返回。被忽略的问题会有 `dismissed_version`，因此如果你只关心尚未忽略的问题，请检查该键。
- 你已禁用的集成条目中的问题也会返回，即使 [`issues`](/home-assistant/template-functions/issues/) 会将它们排除在外。
- 重启后，该函数可能返回重启前存在、但集成尚未再次上报的问题。
- 诸如 `severity` 之类的详细信息仅适用于持久性问题。使用某个键之前，请先检查它是否存在。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 显示问题是否被忽略

查找特定问题并显示你是否忽略了它。

{% example %}
template: |
  {% set backup_issue = issue("backup", "automatic_backup_failed") %}
  {% if not backup_issue %}
    No issue found
  {% elif backup_issue.dismissed_version %}
    Backup issue ignored in {{ backup_issue.dismissed_version }}
  {% else %}
    Backup issue is open
  {% endif %}
type: string
output: "Backup issue is open"
{% endexample %}

### 基于问题发送条件通知

仅当特定修复问题存在且你尚未忽略它时，才发送通知。

{% example %}
action: |
  actions:
    - condition: template
      value_template: >
        {% set zwave_issue = issue("zwave_js", "invalid_server_version") %}
        {{ zwave_issue is not none and not zwave_issue.dismissed_version }}
    - action: notify.mobile
      data:
        message: "Z-Wave server version isn't supported. Check repairs."
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
