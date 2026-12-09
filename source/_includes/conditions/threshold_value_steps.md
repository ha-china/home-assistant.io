{% comment %}
可复用的"在自动化中使用……"步骤，用于将读数与阈值映射模式（高于/低于/范围内/范围外）进行比较的实体条件。由 humidity.is_value 使用；可被 climate.is_target_humidity、light.is_brightness、counter.is_value 等复用。

参数：
  title         UI 显示名称。例如："相对湿度"。
  sensor        传感器名词。例如："湿度传感器"。
  areas         示例区域。例如："卧室或浴室"。
  value_long    数字输入的表述。例如："直接输入固定百分比，例如 `65` 表示 65%"。
  has_unit      设置（为任意值）以添加"单位"步骤。需要 unit_label 和 unit_options。
  unit_label    单位标签。例如："温度单位"、"能量单位"。
  unit_options  用于行文的允许单位的简单列表。例如："°C 或 °F"。
{% endcomment %}
要在自动化中使用 {{ include.title }}：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择您的 {{ include.sensor }} 所在的区域（例如您的 {{ include.areas }}）。您也可以选择设备、特定实体或标签。
5. 在为该目标显示的条件中，选择 {{ include.title }}。
6. 在 **阈值类型** 下，设置条件所比较的级别：
   1. 选择读数必须 **高于**、**低于**、**在范围内** 还是 **在范围外** 阈值。
   2. 选择 **数字** 或 **实体**：
      - **数字**：输入 {{ include.value_long }}。对于 **在范围内** 或 **在范围外**，需同时输入下限和上限。
      - **实体**：使用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值：
        - 数字辅助元素：您无需编辑自动化即可调整阈值。传感器读数会与数字辅助元素的当前值进行比较。
        - 传感器：其当前读数即为阈值，并随传感器变化自动更新。
        - 对于 **在范围内** 或 **在范围外**，您需要两个实体：一个用于下限，一个用于上限（例如两个独立的数字辅助元素）。
        - 如果您没有数字辅助元素，可以通过选择 **创建新的数字辅助元素** 来创建一个。
{%- if include.has_unit %}
7. 在 **单位** 下，选择用于阈值比较的 {{ include.unit_label }}({{ include.unit_options }})。
{%- endif %}
8. 在 **条件满足条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
9. 选择 **保存**。
