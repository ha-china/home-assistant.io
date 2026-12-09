{% comment %}
用于使用阈值映射模式的"changed"实体触发器的可复用"YAML 中的选项"代码块。

参数：
  unit_phrase_yaml    字面值的表述方式。例如："0–100 的字面百分比"。
  has_unit            设置（为任意值）以添加 unit_of_measurement 指南和示例。
                      需要 unit_label、unit_options_code、unit_default、
                      unit_example_entity 和 unit_example_value。
  unit_label          单位标签。例如："温度单位"、"能量单位"。
  strict_unit         当实体阈值必须报告允许单位之一（不允许回退到系统单位）时设置（为任意值）。
  unit_options_code   允许单位的行内代码列表。例如："`°C` 或 `°F`"。
  unit_default        示例中使用的默认单位。例如："°C"。
  unit_example_entity 示例中使用的实体引用。例如：
                      "input_number.comfort_temperature_min"。
  unit_example_value  示例中使用的字面数字。例如："24"。
  entity_unit_note    可选。替换关于阈值实体单位的句子，适用于单位规则不同的域。
{% endcomment %}
{% options_yaml %}
threshold:
  description: |
    一个映射，定义哪种变化会触发触发器：

    - `type: any`：任何变化都会触发（无需其他键）。
    - `type: above`（不含边界）：设置最小值。当读数严格大于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 {{ include.unit_phrase_yaml }}）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置最大值。当读数严格小于 `value` 时触发。等于 `value` 的读数不会触发。为 `value` 提供一个 `number` 键（用于 {{ include.unit_phrase_yaml }}）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。等于任一边界的读数都会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 {{ include.unit_phrase_yaml }}）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围之外。当读数低于 `value_min` 或高于 `value_max` 时触发。等于任一边界的读数不会触发。提供 `value_min` 和 `value_max`，每个都带有一个 `number` 键（用于 {{ include.unit_phrase_yaml }}）或一个 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
{% if include.has_unit %}

    使用 `number` 键时，还必须包含 `unit_of_measurement` 以指定 {{ include.unit_label }}({{ include.unit_options_code }})。{% if include.entity_unit_note %}{{ include.entity_unit_note }}{% elsif include.strict_unit %}使用 `entity` 键时，单位取自实体本身，因此实体必须以 {{ include.unit_options_code }} 报告其单位。{% else %}使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位无法被 Home Assistant 转换，则触发器不会响应。{% endif %}

    例如:

    ```yaml
    threshold:
      type: outside
      value_min:
        entity: "{{ include.unit_example_entity }}"
      value_max:
        number: "{{ include.unit_example_value }}"
        unit_of_measurement: "{{ include.unit_default }}"
    ```

    `sensor` 或 `number` 实体的当前值会被用作阈值，从而可以动态比较两个读数。
{% endif %}
  required: true
  type: map
{% endoptions_yaml %}
