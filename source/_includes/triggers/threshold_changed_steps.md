{% comment %}
可复用的"在自动化中使用……"步骤，适用于使用阈值映射模式（type: any/above/below/between/outside）并在"changed"事件时触发的实体触发器。由 humidity.changed 使用；可被 climate.target_humidity_changed、light.brightness_changed、battery.level_changed 等复用。

参数：
  title           UI 显示名称。例如："相对湿度发生变化"。
  sensor          传感器名词。例如："湿度传感器"。
  areas           示例区域。例如："浴室或卧室"。
  unit_phrase_ui  数值输入的措辞。例如："固定百分比（0–100%）"。
  has_unit        设置（为任意值）以添加"单位"步骤。需要 unit_label 和 unit_options。
  unit_label      单位标签。例如："温度单位"、"能量单位"。
  unit_options    用于行文的允许单位的简单列表。例如："°C 或 °F"。
{% endcomment %}
要在自动化中使用 {{ include.title }}：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 {{ include.sensor }} 所在的区域（例如您的 {{ include.areas }}）。您也可以选择设备、特定实体或标签。当您以多个实体为目标（通过区域、标签或多个实体选择）时，只要其中任何一个发生变化，触发器就会触发。
5. 在该目标显示的触发器中，选择 {{ include.title }}。
6. 在 **阈值类型** 下，配置何种变化会触发触发器：
   - 选择 **任意变化**，无论方向或新值如何，任何变化都会触发。
   - 选择 **高于** 或 **低于** 并输入一个数值，仅当新读数高于或低于该数值时触发。
   - 选择 **在范围内** 并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择 **在范围外** 并输入下限和上限，仅当新读数超出该范围时触发。
   - 对于每个选项，您可以输入 {{ include.unit_phrase_ui }}，或选择一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择 **创建新的数字辅助元素** 来创建一个。
{%- if include.has_unit %}
7. 在 **单位** 下，选择用于阈值比较的 {{ include.unit_label }}({{ include.unit_options }})。
{%- endif %}
8. 选择 **保存**。
