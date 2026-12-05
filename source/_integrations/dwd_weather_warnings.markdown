---
description: 有关如何将 Deutscher Wetterdienst 天气预警集成到 Home Assistant 的说明。
ha_release: 0.51
ha_domain: dwd_weather_warnings
---

**Deutscher Wetterdienst 天气预警** {% term integration %} 使用 [Deutscher Wetterdienst (DWD)](https://www.dwd.de) 作为当前和未来天气预警的来源。配置的传感器每 15 分钟检查一次数据。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Warncell ID 或名称:
  description: 区域的标识符。它可以是 warncell ID（整数）或 warncell 名称。强烈建议使用 warncell ID，因为 warncell 名称有时并不唯一。有效 warncell ID 和名称的列表可在[这里](https://www.dwd.de/DE/leistungen/opendata/help/warnungen/cap_warncellids_csv.html)找到。部分 warncell 已过时但仍被列出。如果设置失败，请在列表中搜索名称相似的 warncell。如果 warncell 名称不唯一，则会在报告的 `region_name` 后附加 `" (not unique used ID)!"`。
Device tracker 实体:
  description: 用于识别 warncell 的 `device_tracker` 实体。该实体*必须*包含 `latitude` 和 `longitude` 属性。设置此字段或 `Warncell ID or name` 中的任一项是必需的，但不能同时设置两者。
{% endconfiguration_basic %}

### 属性

| 属性 | 描述 |
| ------------ | -------------------------------------- |
| `last_update` | *（时间）* DWD 上次更新的时间和日期（UTC）。 |
| `region_name` | *（字符串）* 请求的区域名称。如果提供了名称，这应与配置中的区域名称相同。 |
| `region_id` | *（整数）* 由 DWD 分配的区域 ID。如果提供了 ID，这应与配置中的区域 ID 相同。 |
| `warning_count` | *（整数）* 已发布预警的数量。同一时间可能会发布多个预警。 |
| `warning_<x>` | *（列表）* 作为整体对象的预警，包含以下嵌套属性。 |
| `warning_<x>_level` | *（整数）* 已发布的预警级别（0 - 4）。<br/>0：无警告（Keine Warnungen） <br/>1：天气预警（Wetterwarnungen） <br/>2：显著天气预警（Warnungen vor markantem Wetter）<br/>3：恶劣天气预警（Unwetterwarnungen）<br/>4：极端恶劣天气预警（Warnungen vor extremem Unwetter） |
| `warning_<x>_type` | *（整数）* 已发布的预警类型。更多信息可在[这里](https://www.dwd.de/DE/leistungen/opendata/help/warnungen/warning_codes_pdf.pdf?__blob=publicationFile&v=5)找到。 |
| `warning_<x>_name` | *（字符串）* 与预警类型相关的预警名称，以简短字符串表示。 |
| `warning_<x>_headline` | *（字符串）* 天气预警的官方标题。 |
| `warning_<x>_start` | *（时间）* 已发布预警的开始时间和日期（UTC）。 |
| `warning_<x>_end` | *（时间）* 已发布预警的结束时间和日期（UTC）。 |
| `warning_<x>_description` | *（字符串）* 已发布预警的详细信息。 |
| `warning_<x>_instruction` | *（字符串）* DWD 有时会提供有关针对已发布预警应采取预防措施的有用信息。 |
| `warning_<x>_parameters` | *（列表）* 附加预警参数的列表。更多信息可在[这里](https://www.dwd.de/DE/leistungen/opendata/help/warnungen/warning_codes_pdf.pdf?__blob=publicationFile&v=5)找到。 |
| `warning_<x>_color` | *（字符串）* DWD 预警颜色，编码为 `#rrggbb`。 |

{% note %}
在属性名称中，`x` 是预警的计数器，从 `1` 开始。
{% endnote %}

### 一些示例自动化

以下示例会将 DWD 高于 2 级的预警标题及其描述朗读到你的本地媒体播放器。

```yaml
alias: DWD-Warning at level 3
description: DWD-Warnings at level 3
triggers:
  - entity_id: sensor.<your_city>_current_warning_level
    above: 2
    trigger: numeric_state
conditions:
  - condition: state
    entity_id: sensor.<your_city>_current_warning_level
    state: "3"
  - condition: time
    after: "06:20:00"
  - condition: time
    before: "22:00:00"
actions:
  - data:
      volume_level: 0.14
    target:
      device_id: <your_device_id>
    action: media_player.volume_set
  - target:
      entity_id: media_player.<your_mediaplayer>
    data:
      message: >
        Warning! There are {{
        state_attr('sensor.<your_city>_current_warning_level',
        'warning_count') }} weather-warnings from DWD.·  {%
        for i in range(0,
        (state_attr('sensor.<your_city>_current_warning_level',
        'warning_count')|int) + 1 | int ) %}
          {% set headline = state_attr('sensor.<your_city>_current_warning_level', 'warning_' ~ i ~ '_headline') %}
          {% set description = state_attr('sensor.<your_city>_current_warning_level', 'warning_' ~ i ~ '_description') %}
          {% set instruction = state_attr('sensor.stadt_osnabruck_current_warning_level', 'warning_' ~ i ~ '_instruction') %}
          {% if headline and description %} 
            Warning {{ i }}:
          {% if headline %} {{ headline }} {% endif %}
          {% if description %} {{ description }} {% endif %}
          {% if instruction %} {{ instruction }} {% endif %}
          {% endif %}
        {% endfor %}
    action: tts.google_translate_say
    enabled: true
mode: single
```

将 `<your_city>`、你的 `<your_device_id>` 和 `<your_mediaplayer>` 替换为你的实体名称。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
