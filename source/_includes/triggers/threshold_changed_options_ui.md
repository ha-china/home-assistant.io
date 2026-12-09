{% comment %}
可复用的"UI 中的选项"块，适用于使用
阈值映射架构的"changed"实体触发器。

参数：
  unit_phrase_ui     值输入的措辞。例如："固定百分比（0–100%）"。
  has_unit           设置（为任意值）以添加"单位"行。需要 unit_label、
                     unit_options_code 和 unit_default。
  unit_label         单位标签。例如："温度单位"、"能量单位"。
  unit_options_code  允许单位的行内代码列表。例如："`°C` 或 `°F`"。
  unit_default       可选。UI 中显示的默认单位。例如："°C"。
{% endcomment %}
{% options_ui %}
阈值类型:
  description: |
    控制哪些变化会触发该触发器：

    - **任何变化**：发生任何变化时都会触发，无论方向或新值如何。
    - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。等于阈值的读数不会触发该触发器。
    - **在范围内**（含边界）：当新读数介于两个边界之间时触发。等于任一边界的读数会触发该触发器。
    - **在范围外**（不含边界）：当新读数低于下边界或高于上边界时触发。等于任一边界的读数不会触发该触发器。

    对于每种模式，您都可以输入 {{ include.unit_phrase_ui }}，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
{% if include.has_unit %}
单位:
  description: 用于阈值比较的 {{ include.unit_label }}。接受 {{ include.unit_options_code }}。使用数值阈值时必填（使用实体引用时无需填写）。{% if include.unit_default %} 默认值为 `{{ include.unit_default }}`。{% endif %}
{% endif %}
{% endoptions_ui %}
