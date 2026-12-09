{% comment %}
用于针对阈值映射架构测试读数的实体条件的可复用"UI 中的选项"区块。

参数：
  value_short        数字输入的表述。例如："固定百分比（0–100）"。
  has_unit           设置（为任意值）以添加"单位"行。需要 unit_label、
                     unit_options_code 和 unit_default。
  unit_label         单位标签。例如："温度单位"、"能量单位"。
  unit_options_code  允许单位的内联代码列表。例如："`°C` 或 `°F`"。
  unit_default       可选。UI 中显示的默认单位。例如："°C"
{% endcomment %}
{% options_ui %}
阈值类型:
  description: |
    实体读数与之比较的阈值。**高于**和**低于**是互斥的：读数等于阈值时不通过。**在范围内**包含两个边界：读数等于任一边界即通过。**在范围外**排除两个边界：读数等于任一边界时不通过。选择**数字**以输入 {{ include.value_short }}，或选择**实体**以使用传感器或数字辅助元素作为动态阈值。
{% if include.has_unit %}
单位:
  description: 用于阈值比较的 {{ include.unit_label }}。接受 {{ include.unit_options_code }}。使用数字阈值时必填（使用实体引用时无需填写）。
{%- if include.unit_default %}
  default: "{{ include.unit_default }}"
{%- endif %}
{% endif %}
条件通过条件:
  description: |
    当目标为多个实体时，控制结果的组合方式：

    - **任意**：只要至少一个目标实体满足阈值，条件即通过（默认）。
    - **全部**：只有所有目标实体都满足阈值时，条件才通过。
{% endoptions_ui %}
