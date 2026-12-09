---
description: 在 Home Assistant 中创建时间和日期传感器的说明。
ha_release: pre 0.7
ha_domain: time_date
---

**Time & Date** {% term integration %} 集成提供以不同格式显示当前日期或时间的传感器。所有数值均基于在 {% my general title="**Settings** > **System** > **General**" %} 中配置的时区。

{% include integrations/config_flow.md %}

## 配置选项

在设置过程中，选择传感器类型。该集成会以所选格式创建一个传感器。

{% configuration_basic %}
Sensor type:
  description: "以给定格式提供数据的日期、时间或日期时间传感器。"
{% endconfiguration_basic %}

可用选项包括：

- **Time**：当前本地时间，例如 `14:30`。
- **Date**：当前日期，例如 `2026-04-12`。
- **Date & Time**：当前日期和时间，例如 `2026-04-12, 14:30`。
- **Date & Time (UTC)**：UTC 格式的当前日期和时间，例如 `2026-04-12, 12:30`。
- **Date & Time (ISO)**：ISO 8601 格式的当前日期和时间，例如 `2026-04-12T14:30:00`。
- **Time & Date**：当前时间和日期（顺序相反），例如 `14:30, 2026-04-12`。
- **Time (UTC)**：UTC 格式的当前时间，例如 `12:30`。

## 支持的功能

**Time & Date** 集成提供以下实体。

### 传感器

根据配置期间选择的传感器类型，可以使用以下传感器之一。

- **Time**
  - **描述**：当前本地时间，格式为 `HH:MM`。
- **Date**
  - **描述**：当前日期，格式为 `YYYY-MM-DD`。
- **Date & Time**
  - **描述**：当前日期和时间，格式为 `YYYY-MM-DD, HH:MM`。
- **Date & Time (UTC)**
  - **描述**：UTC 格式的当前日期和时间，格式为 `YYYY-MM-DD, HH:MM`。
- **Date & Time (ISO)**
  - **描述**：ISO 8601 格式 `YYYY-MM-DDTHH:MM:SS` 的当前日期和时间。
- **Time & Date**
  - **描述**：当前时间和日期（顺序相反），格式为 `HH:MM, YYYY-MM-DD`。
- **Time (UTC)**
  - **描述**：UTC 格式的当前时间，格式为 `HH:MM`。

您可以按照[从视图添加卡片的说明](/home-assistant/dashboards/cards/#to-add-a-card-from-a-view)，在仪表盘视图中显示传感器实体的数据。

## 数据更新

包含时间的传感器每分钟更新一次。仅日期的传感器每天午夜更新一次。

<p class='img'>
  <img src='/home-assistant/images/screenshots/time_date.png' />
</p>

## 创建自定义时间和日期传感器

如果您想要一个具有自定义日期或时间格式的传感器，可以在 {% term "`configuration.yaml`" %} 文件中创建一个[模板传感器](/home-assistant/integrations/template/)。下面的示例使用通过 **Date & Time (ISO)** 传感器类型创建的传感器作为数据源，并使用 [`timestamp_custom()`](/home-assistant/template-functions/timestamp_custom/) 以标准 [Python datetime 格式化](https://docs.python.org/3/library/datetime.html#strftime-and-strptime-behavior)对其进行重新格式化。

将以下内容添加到您的 {% term "`configuration.yaml`" %} 中：
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
template:
  - sensor:
      - name: "Date and time"
        state: >
          {{
            as_timestamp(states('sensor.date_time_iso'))
            | timestamp_custom('%A %B %-d, %I:%M %p')
          }}
        icon: "mdi:calendar-clock"
```

这需要在此集成中设置 **Date & Time (ISO)** 传感器类型。

## 更多与时间相关的资源

有关在模板中使用与时间相关的变量和传感器的更多信息，请参阅 [`today_at`](/home-assistant/template-functions/today_at/)、[`now`](/home-assistant/template-functions/now/) 和 [`as_timestamp`](/home-assistant/template-functions/as_timestamp/) 的模板函数参考。
