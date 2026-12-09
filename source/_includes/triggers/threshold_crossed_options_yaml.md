{% comment %}
用于使用阈值映射模式的"跨越阈值"实体触发器的可复用"YAML 中的选项"块。`behavior` 和 `for` 字段描述在整个系列中完全相同。适用于无单位的成员（湿度、亮度、电池）；带单位的成员（温度、能量等）会在阈值描述中附加一条 unit_of_measurement 说明。

参数：
  unit_phrase_yaml    字面值的表述方式。例如："0–100 的字面百分比"。
  example_value       行内示例中使用的值（无单位成员）。例如："70"。
  has_unit            设置（为任意值）以添加 unit_of_measurement 说明及单位风格的示例。需要同时提供 unit_label、unit_options_code、unit_default、unit_example_entity 和 unit_example_value。
  unit_label          单位标签。例如："温度单位"、"能量单位"。
  strict_unit         当实体阈值必须报告允许单位之一（不允许回退到系统单位）时设置（为任意值）。
  unit_options_code   允许单位的行内代码列表。例如："`°C` 或 `°F`"。
  unit_default        示例中使用的默认单位。例如："°C"。
  unit_example_entity 示例中使用的实体引用。例如：
                      "input_number.max_comfort_temperature"。
  unit_example_value  示例中使用的字面数字。例如："18"。
  entity_unit_note    可选。对于单位规则不同的域，替换关于阈值实体单位的句子。
{% endcomment %}
{% options_yaml %}
threshold:
  description: |
    定义触发触发器所需跨越阈值的映射：

    - `type: above`（不含边界）：设置最小值。当读数跨越到严格高于 `value` 时触发。等于 `value` 的读数不会触发跨越。为 `value` 提供一个 `number` 键（用于 {{ include.unit_phrase_yaml }}）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置最大值。当读数跨越到严格低于 `value` 时触发。等于 `value` 的读数不会触发跨越。为 `value` 提供一个 `number` 键（用于 {{ include.unit_phrase_yaml }}）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当读数跨越进入该范围时触发。等于任一边界的读数都在范围内。提供 `value_min` 和 `value_max`，各自带一个 `number` 键（用于 {{ include.unit_phrase_yaml }}）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围之外。当读数跨越离开该范围时触发。等于任一边界的读数仍被视为在范围内。提供 `value_min` 和 `value_max`，各自带一个 `number` 键（用于 {{ include.unit_phrase_yaml }}）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

{% if include.has_unit %}

    使用 `number` 键时，还必须包含 `unit_of_measurement` 来指定 {{ include.unit_label }}({{ include.unit_options_code }})。{% if include.entity_unit_note %}{{ include.entity_unit_note }}{% elsif include.strict_unit %}使用 `entity` 键时，单位取自实体本身，因此实体必须以 {{ include.unit_options_code }} 报告其单位。{% else %}使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位无法被 Home Assistant 转换，则触发器不会响应。{% endif %}

    例如:

    ```yaml
    threshold:
      type: between
      value_min:
        number: "{{ include.unit_example_value }}"
        unit_of_measurement: "{{ include.unit_default }}"
      value_max:
        entity: "{{ include.unit_example_entity }}"
    ```

    `sensor` 或 `number` 实体的当前值会被用作阈值，从而可以动态比较两个读数。
{% else %}

    例如:

    ```yaml
    threshold:
      type: above
      value:
        number: "{{ include.example_value }}"
    ```
{% endif %}
  required: true
  type: map
behavior:
  description: |
    当目标为多个实体时，控制触发器何时触发：

    - `each`（默认）：每当任一目标实体跨越阈值时触发。
    - `first`：仅在第一次跨越阈值时触发。
    - `all`：仅在所有目标实体都跨越阈值后触发。
  required: false
  type: string
  default: each
for:
  description: |
    读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}
