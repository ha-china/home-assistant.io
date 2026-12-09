{% comment %}
可复用的"在自动化中使用……"步骤，适用于使用阈值映射模式
且在读数越过阈值时触发的实体触发器。由 humidity.crossed_threshold 使用；
climate.target_humidity_crossed_threshold、light.brightness_crossed_threshold、
battery.level_crossed_threshold 等可复用。

参数：
  title           UI 显示名称。例如："相对湿度越过阈值"。
  sensor          传感器名词。例如："湿度传感器"。
  areas           示例区域。例如："浴室或地下室"。
  unit_phrase_ui  数值输入措辞。例如："固定百分比（0–100%）"。
  has_unit        设置（为任意值）以添加"单位"步骤。需要 unit_label 和 unit_options。
  unit_label      单位标签。例如："温度单位"、"能量单位"。
  unit_options    用于文案的允许单位简单列表。例如："°C 或 °F"。
{% endcomment %}
要在自动化中使用 {{ include.title }}：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择你想要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择你的 {{ include.sensor }} 所在的区域（例如你的 {{ include.areas }}）。你也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择 {{ include.title }}。
6. 在 **阈值类型** 下，配置读数必须进入才能让触发器触发的区间：
   - 选择 **高于** 或 **低于** 并输入一个值，当读数越过该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，当读数从外部进入该范围时触发。
   - 选择 **在范围外** 并输入下限和上限，当读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，你可以输入 {{ include.unit_phrase_ui }}，也可以选择一个传感器实体或[数值辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数值辅助元素，可以选择 **创建新的数值辅助元素** 来创建一个。
{%- if include.has_unit %}
7. 在 **单位** 下，选择用于阈值比较的 {{ include.unit_label }}({{ include.unit_options }})。
{%- endif %}
8. 在 **触发时机** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**，以控制目标为多个实体时触发器的行为。
9. 在 **至少持续** 下，设置读数必须超过阈值并保持多长时间，触发器才会触发。保持为零则立即触发。
10. 选择 **保存**。
