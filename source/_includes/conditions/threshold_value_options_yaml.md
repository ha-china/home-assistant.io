{% comment %}
用于实体条件的可复用"YAML 中的选项"代码块，该条件将读数与阈值映射模式进行比较。`behavior` 的描述在整个系列中共享。无单位的成员（湿度、亮度、计数器）使用针对各类型的"提供数值……"指引；带单位的成员（温度、能量等）则使用 unit_of_measurement 指引以及一个带单位的示例。

参数：
  range_note          above/below（无单位）的括号内范围。例如："0–100"。
  number_final        结尾的数值指引（无单位）。例如："a percentage value (0–100)"。
  has_unit            设置（为任意值）以启用 unit_of_measurement 指引和示例。
                      需要 unit_default、unit_example_entity 和 unit_example_value。
  unit_default        示例中使用的默认单位。例如："°C"。
  unit_example_entity 示例中使用的实体引用。例如：
                      "input_number.comfort_temperature_min"。
  unit_example_value  示例中使用的字面数字。例如："22"。
  threshold_required  threshold 字段为 "true" 或 "false"。默认 "false"。
  entity_unit         可选（无单位成员）。阈值实体必须使用的行内代码单位。
                      例如："`%`"。如果任何单位都可以（计数器），则省略。
  entity_unit_note    可选（带单位的成员）。替换关于阈值实体单位的句子，
                      适用于单位规则不同的域。
{% endcomment %}
{% options_yaml %}
threshold:
  description: |
    实体读数与之比较的阈值：

    - `type: above`（不含边界）：设置一个最小值。读数必须严格高于阈值才能通过。{% unless include.has_unit %} 为 `value` 提供 `number` 键({{ include.range_note }})或 `entity` 键。{% endunless %}
    - `type: below`（不含边界）：设置一个最大值。读数必须严格低于阈值才能通过。{% unless include.has_unit %} 为 `value` 提供 `number` 键({{ include.range_note }})或 `entity` 键。{% endunless %}
    - `type: between`（含边界）：定义一个范围。读数必须介于两个边界之间，或等于其中之一，才能通过。{% unless include.has_unit %} 为 `value_min` 和 `value_max` 各提供 `number` 键或 `entity` 键。{% endunless %}
    - `type: outside`（不含边界）：定义一个范围之外的条件。读数必须超出任一边界才能通过。{% unless include.has_unit %} 为 `value_min` 和 `value_max` 各提供 `number` 键或 `entity` 键。{% endunless %}
{% if include.has_unit %}

    对于 `type: above` 和 `type: below`，请使用 `value`，并搭配 `number` 和 `unit_of_measurement`，或 `entity`。对于 `type: between` 和 `type: outside`，请使用 `value_min` 和 `value_max`，并各搭配 `number` 和 `unit_of_measurement`，或 `entity`。例如：

    ```yaml
    threshold:
      type: between
      value_min:
        entity: "{{ include.unit_example_entity }}"
      value_max:
        number: "{{ include.unit_example_value }}"
        unit_of_measurement: "{{ include.unit_default }}"
    ```

    使用 `entity` 时，在条件被求值的时刻，其实时读数会被用作阈值，这让你可以动态地比较两个读数。{% if include.entity_unit_note %}{{ include.entity_unit_note }}{% else %}Home Assistant 会将数值从实体的单位进行转换。如果实体没有单位，或其单位无法被 Home Assistant 转换，则条件不通过。{% endif %}
{% else %}

    对于 `number` 键，请使用 {{ include.number_final }}。对于 `entity` 键，请使用 `input_number`、`number` 或 `sensor` 实体。{% if include.entity_unit %} 该实体必须使用 {{ include.entity_unit }} 作为其单位。如果它使用其他单位，或没有单位，则条件不通过。{% endif %}
{% endif %}
  required: "{{ include.threshold_required | default: \"false\" }}"
  type: map
behavior:
  description: |
    当目标为多个实体时，控制结果的组合方式：

    - `any`：只要至少一个目标实体达到阈值，条件即通过。
    - `all`：只有当所有目标实体都达到阈值时，条件才通过。
  required: false
  type: string
  default: any
{% endoptions_yaml %}
