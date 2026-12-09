---
description: Home Assistant 运行时错误和警告的摘要。
ha_release: 0.58
ha_domain: system_log
---

**系统日志（System Log）**{% term integration %} 集成存储 Home Assistant 中所有已记录的错误和警告信息。要查看日志，请前往 {% my logs title="**Settings** > **System** > **Logs**" %}（提供精简日志和完整原始日志）。为避免日志数据使 Home Assistant 过载，精简日志中仅存储最近 50 条错误和警告。较旧的条目会自动从精简日志中丢弃；完整原始日志则保留所有记录。可以使用参数 `max_entries` 更改精简日志中存储的日志条目数量。

## 配置

此集成由 `frontend` 自动加载（因此如果您正在使用前端，则无需进行任何操作）。如果您没有使用前端，或者希望更改参数，请将以下部分添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
system_log:
  max_entries: MAX_ENTRIES
```

{% configuration %}
max_entries:
  description: 精简日志中存储的条目数量（较旧的条目会被丢弃）。
  required: false
  type: integer
  default: 50
fire_event:
  description: 是否触发事件（当用于触发器时需要）。
  required: false
  type: string
  default: false
{% endconfiguration %}

{% include integrations/actions.md %}

## 事件

错误和警告会作为事件 `system_log_event` 发布，因此可以编写自动化，在出现警告或错误时触发。每个事件中包含以下信息：

| 字段        | 描述                                                                        |
| ----------- | --------------------------------------------------------------------------- |
| `level`     | 根据严重程度为 `WARNING` 或 `ERROR`。                                       |
| `source`    | 触发错误的文件，例如 `core.py` 或 `media_player/yamaha.py`。                |
| `exception` | 完整的堆栈跟踪（如果可用），否则为空字符串。                                |
| `message`   | 错误的描述性消息，例如 "Error handling request"。                           |
| `name`      | 集成的名称，例如 `homeassistant.components.device_tracker`                  |
| `timestamp` | 双精度 Unix 时间戳，例如 1517241010.237416。                                |

这些事件的实时示例可以在 [Home Assistant 日志](/home-assistant/integrations/logger/#viewing-logs)中找到。例如，一个示例如下所示：

```text
2019-02-14 16:20:35 ERROR (MainThread) [homeassistant.loader] Unable to find integration system_healt
2019-02-14 16:20:36 ERROR (MainThread) [homeassistant.components.device_tracker] Error setting up platform google_maps
Traceback (most recent call last):
  File "/home/fab/Documents/repos/ha/home-assistant/homeassistant/integrations/device_tracker/__init__.py", line 184, in
[...]
```

消息（"Unable to find integration system_healt"）、名称（`homeassistant.loader`）和级别（`ERROR`）可以轻松地从日志中提取。同时也会显示确切的时间戳以及是否存在堆栈跟踪。

## 示例

以下是一些使用 `system_log` 发布的事件的示例。要使这些示例生效，必须将 `fire_event` 设置为 `true`。

### 统计警告数量

这将创建一个 `counter`，每次记录警告时都会增加：

```yaml
counter:
  warning_counter:
    name: Warnings
    icon: mdi:alert

automation:
  - alias: "Count warnings"
    triggers:
      - trigger: event
        event_type: system_log_event
        event_data:
          level: WARNING
    actions:
      - action: counter.increment
        target:
          entity_id: counter.warning_counter
```

### 条件消息

每当记录的错误或警告的消息中包含单词 "action" 时，此自动化都会创建一个持久通知：

```yaml
automation:
  - alias: "Create notifications for 'action' errors"
    triggers:
      - trigger: event
        event_type: system_log_event
    conditions:
      - condition: template
        value_template: '{{ "action" in trigger.event.data.message[0] }}'
    actions:
      - action: persistent_notification.create
        data:
          title: "Something bad happened"
          message: "{{ trigger.event.data.message[0] }}"
```

### 写入日志

当门被打开时，此自动化将创建一条新的日志条目：

```yaml
automation:
  - alias: "Log door opened"
    triggers:
      - trigger: state
        entity_id: binary_sensor.door
        from: "off"
        to: "on"
    actions:
      - action: system_log.write
        data:
          message: "Door opened!"
          level: info
```
