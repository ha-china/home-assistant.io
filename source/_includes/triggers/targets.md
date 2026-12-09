{% comment %}
参数：
  domain                    可选。示例中使用的域。默认为页面所属的域。
  entity_type               可选。用通俗的语言描述该触发器接受的对象，例如
                            "门传感器或电动门"。默认为"<domain> 实体"。
  example                   可选。一个示例实体 ID。默认为"<domain>.living_room"。
  custom_trigger_variables  可选。设置（为任意值）以省略默认的"触发器变量"
                            部分，适用于传递不同数据的触发器。页面随后会
                            在此 include 之后添加自己的"触发器变量"部分。
{% endcomment %}
{%- assign target_domain = include.domain | default: page.domain -%}
{%- capture default_entity_type %}{{ target_domain }} 实体{% endcapture -%}
{%- assign target_entity_type = include.entity_type | default: default_entity_type -%}
{%- capture default_example %}{{ target_domain }}.living_room{% endcapture -%}
{%- assign target_example = include.example | default: default_example -%}

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 {% term entity %}、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 {{ target_entity_type }}。

- **实体**：一个特定的 {{ target_entity_type }}，例如 `{{ target_example }}`。
- **设备**：属于某个设备的所有 {{ target_entity_type }}。
- **区域**：某个房间或区域中的所有 {{ target_entity_type }}。
- **楼层**：某个楼层上的所有 {{ target_entity_type }}。
- **标签**：共享某个标签的所有 {{ target_entity_type }}。

您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。

要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅[自动化目标](/home-assistant/docs/automation/targets/)。

要排除其中一些实体，请参阅[排除目标](/home-assistant/docs/automation/targets/#excluding-targets)。例如，您可以排除某个区域中的一个 {{ target_entity_type }}。

{% if page.trigger %}{% unless include.custom_trigger_variables %}
### 触发器变量

当触发器响应时，`trigger` 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。

以下触发器专用变量可用：

- `trigger.entity_id`：使触发器响应的实体的实体 ID。
- `trigger.from_state`：该实体的上一个状态对象。
- `trigger.to_state`：该实体的新状态对象。
- `trigger.for`：表示触发条件被满足时长的 Timedelta 对象（如适用）。

例如，在动作中使用 {% raw %}`{{ trigger.to_state.name }}`{% endraw %}，以便在通知中包含使触发器响应的实体的名称。

`trigger` 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。
{% endunless %}{% endif %}
