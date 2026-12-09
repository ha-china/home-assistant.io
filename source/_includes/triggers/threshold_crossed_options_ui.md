{% comment %}
用于使用阈值映射模式的"越过阈值"实体触发器的可复用"UI 中的选项"区块。

参数：
  unit_phrase_ui     数值输入的措辞。例如："固定百分比（0–100%）"。
  has_unit           设置（为任意值）以添加"单位"行。需要 unit_label、
                     unit_options_code 和 unit_default。
  unit_label         单位标签。例如："温度单位"、"能量单位"。
  unit_options_code  允许单位的行内代码列表。例如："`°C` 或 `°F`"。
  unit_default       可选。UI 中显示的默认单位。例如："°C"。
{% endcomment %}
{% options_ui %}
阈值类型:
  description: |
    控制哪些越阈情况会触发触发器：

    - **高于**（不含边界）：当读数越过并严格高于阈值时触发。读数等于阈值不会触发越阈。
    - **低于**（不含边界）：当读数越过并严格低于阈值时触发。读数等于阈值不会触发越阈。
    - **在范围内**（含边界）：当读数越过进入范围时触发。读数等于任一边界都被视为在范围内。
    - **在范围外**（不含边界）：当读数越过离开范围时触发。读数等于任一边界仍被视为在范围内。

    对于每种模式，你可以输入 {{ include.unit_phrase_ui }}，或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
{% if include.has_unit %}
单位:
  description: 用于阈值比较的 {{ include.unit_label }}。接受 {{ include.unit_options_code }}。使用数值阈值时必填（使用实体引用时无需填写）。{% if include.unit_default %} 默认值为 `{{ include.unit_default }}`。{% endif %}
{% endif %}
触发时机:
  description: |
    当目标为多个实体时，控制触发器何时触发：

    - **每个**：任何目标实体越过阈值时都会触发。
    - **首个**：仅在首次越阈时触发。
    - **全部**：仅在所有目标实体都越过阈值后触发。

    这对应于 YAML 中的 `behavior` 字段。默认值为**每个**。
  required: false
持续至少:
  description: 读数在越过阈值后必须保持多久，触发器才会触发。有助于避免因短暂波动而触发。例如，将其设置为 `0:05:00`，则仅在读数越过阈值并保持 5 分钟后才触发。默认值为 `0`（立即触发）。
{% endoptions_ui %}
