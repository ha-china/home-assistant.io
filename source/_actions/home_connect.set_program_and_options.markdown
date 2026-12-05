---
title: "设置程序和选项"
action: home_connect.set_program_and_options
domain: home_connect
description: "在 Home Connect 家电上启动或选择一个程序，或为当前活动或已选程序设置选项。"
related_actions:
  - home_connect.start_selected_program
  - home_connect.change_setting
---

使用此动作在 Home Connect 家电上启动或选择一个程序，例如启动洗碗机的节能洗涤程序，或选择一个准备冲泡的咖啡程序。如果省略程序，该动作将为已处于活动状态或已选择的程序设置选项，因此您可以调整正在运行的程序。

您始终需要选择家电，以及该动作是作用于活动程序还是已选程序。之后，您可以选择一个程序、设置一个或多个选项，或两者同时进行。可用选项取决于家电类型，因此洗衣机和咖啡机会显示不同的选项。

{% important %}
您必须提供程序或至少一个选项。如果两者都未提供，该动作将不执行任何操作并报告错误。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置程序和选项：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 从动作列表中，搜索并选择 **Home Connect: Set program and options**。
6. 选择您要控制的家电。
7. 在 **作用于** 下，选择该动作是作用于活动程序还是已选程序。
8. 可选：为您的家电选择一个程序并设置任意选项。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 您要控制的 Home Connect 家电。
Affects to:
  description: 该动作是作用于活动程序（当前正在运行的程序）还是已选程序（已排队等待运行的程序）。选择 **活动程序** 或 **已选程序**。
Program:
  description: 要启动或选择的程序。设置后，家电将根据 **作用于** 的值启动或选择此程序。留空时，该动作仅为活动或已选程序设置选项。
  required: false
{% endoptions_ui %}

此外，UI 会为每种家电类型显示选项组。仅会使用适用于您家电的选项。
完整列表请参见[程序选项](#program-options)。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `home_connect.set_program_and_options`。一个启动洗碗机节能程序的基本示例如下：

{% example %}
action: |
  action: home_connect.set_program_and_options
  data:
    device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
    affects_to: active_program
    program: dishcare_dishwasher_program_eco_50
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 您要控制的 Home Connect 家电的设备 ID。
  required: true
  type: string
affects_to:
  description: 该动作是作用于活动程序还是已选程序。使用 `active_program` 或 `selected_program`。
  required: true
  type: string
program:
  description: 要启动或选择的程序。设置后，家电将根据 `affects_to` 的值启动或选择此程序。省略时，该动作仅为活动或已选程序设置选项。
  required: false
  type: string
{% endoptions_yaml %}

此外，您可以在 `data` 部分以额外键的形式传递程序选项。仅会使用适用于您家电的选项。
完整列表请参见[程序选项](#program-options)。

### 程序选项

可设置的选项取决于家电类型。在 UI 中，它们显示在可折叠的组中。在 YAML 中，您可以在 `data` 部分将它们作为额外键添加。

{% note %}
所有温度选项均以摄氏度为单位。如果您的家电使用华氏度，Home Assistant 会在将值发送到家电时自动将其转换为华氏度。
{% endnote %}

空调选项：

- `heating_ventilation_air_conditioning_air_conditioner_option_setpoint_temperature`: 目标温度，空调将保持该温度。
- `heating_ventilation_air_conditioning_air_conditioner_option_fan_speed_percentage`: 风扇速度百分比（1 到 100）。
- `heating_ventilation_air_conditioning_air_conditioner_option_fan_speed_mode`: 风扇速度模式，手动或自动。

清洁机器人选项：

- `consumer_products_cleaning_robot_option_reference_map_id`: 使用哪个参考地图。
- `consumer_products_cleaning_robot_option_cleaning_mode`: 首选清洁模式。
- `consumer_products_cleaning_robot_option_suction_power`: 吸力。

咖啡机选项：

- `consumer_products_coffee_maker_option_bean_amount`: 使用的咖啡豆量。
- `consumer_products_coffee_maker_option_fill_quantity`: 用的水量，以毫升为单位。
- `consumer_products_coffee_maker_option_coffee_temperature`: 咖啡温度。
- `consumer_products_coffee_maker_option_bean_container_selection`: 首选豆仓。
- `consumer_products_coffee_maker_option_flow_rate`: 水与咖啡的接触时间，影响咖啡浓度。
- `consumer_products_coffee_maker_option_multiple_beverages`: 是否启用双份出液。
- `consumer_products_coffee_maker_option_coffee_milk_ratio`: 牛奶量。
- `consumer_products_coffee_maker_option_hot_water_temperature`: 热水温度，适合所泡茶的类型。

洗碗机选项：

- `b_s_h_common_option_start_in_relative`: 程序应何时开始，以距现在的秒数表示。
- `dishcare_dishwasher_option_intensiv_zone`: 对下层碗篮施加更高的喷淋压力，用于清洗非常脏的锅具。
- `dishcare_dishwasher_option_brilliance_dry`: 特殊烘干程序，让玻璃杯和塑料制品更加光亮。
- `dishcare_dishwasher_option_vario_speed_plus`: 在保持常规清洗和烘干效果的同时，将程序运行时间缩短最多 66%。
- `dishcare_dishwasher_option_silence_on_demand`: 在选定时间段内启用超静音模式。
- `dishcare_dishwasher_option_half_load`: 针对较小负载的经济清洗，节省能源、水和时间。
- `dishcare_dishwasher_option_extra_dry`: 为玻璃杯和塑料餐具提供更好的烘干效果。
- `dishcare_dishwasher_option_hygiene_plus`: 在更高温度下清洗，实现最大程度的卫生洁净。
- `dishcare_dishwasher_option_eco_dry`: 自动打开门以实现节能烘干。
- `dishcare_dishwasher_option_zeolite_dry`: 特殊烘干程序，改善玻璃杯、盘子和塑料餐具的烘干效果。

烘干机选项：

- `laundry_care_dryer_option_drying_target`: 烘干目标，例如熨烫干、储藏干或特干。

油烟机选项：

- `cooking_common_option_hood_venting_level`: 所需的风扇档位。
- `cooking_common_option_hood_intensive_level`: 强力档位。

烤箱选项：

- `cooking_oven_option_setpoint_temperature`: 烤箱保持的炉腔目标温度。
- `b_s_h_common_option_duration`: 程序的运行时间，超过该时间后家电将停止。
- `cooking_oven_option_fast_pre_heat`: 快速加热烹饪腔。设定温度必须至少为 100 °C（212 °F），否则此选项不会激活。

保温抽屉选项：

- `cooking_oven_option_warming_level`: 保温抽屉的档位。

洗衣机选项：

- `laundry_care_washer_option_temperature`: 洗涤程序的温度。
- `laundry_care_washer_option_spin_speed`: 程序的脱水转速。
- `laundry_care_washer_option_stains`: 要处理的污渍类型。
- `b_s_h_common_option_finish_in_relative`: 程序应何时结束，以距现在的秒数表示。
- `laundry_care_common_option_silent_mode`: 激活静音模式。
- `laundry_care_washer_option_i_dos_1_active`: 激活 i-Dos 1 洗涤剂投放。
- `laundry_care_washer_option_i_dos_2_active`: 激活 i-Dos 2 洗涤剂投放。
- `laundry_care_washer_option_intensive_plus`: 针对重度脏污衣物的强力洗涤。
- `laundry_care_washer_option_less_ironing`: 温和处理衣物以减少褶皱。
- `laundry_care_washer_option_mini_load`: 激活小负载选项。
- `laundry_care_washer_option_prewash`: 在程序中添加预洗循环。
- `laundry_care_washer_option_rinse_hold`: 激活免排水（漂洗暂停）选项。
- `laundry_care_washer_option_soak`: 激活浸泡。
- `laundry_care_washer_option_water_plus`: 激活加水选项。
- `laundry_care_common_option_vario_perfect`: 节省能源（Eco Perfect）或时间（Speed Perfect）。

## 了解更多

- 可用的程序和选项取决于您的家电，并非每台家电都支持此处列出的所有选项。Home Connect API 并不总是与 Home Connect 应用一致，因此应用中可用的某些选项可能无法通过 Home Assistant 使用。
- `affects_to` 的值决定您是更改当前正在运行的程序，还是已排队等待下一个运行的程序。
- 相对时间选项（如相对开始时间和相对结束时间）以秒为单位设置。例如，值 9000 表示 2 小时 30 分钟后。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在电价便宜时夜间启动洗碗机

由于夜间电价通常更便宜，此自动化会在电价下降时启动一个安静的节能程序，但仅在 22:00 到 06:00 之间运行。

- **触发器**: 数值状态越过阈值
  - **实体**: 电价
  - **低于**: `0.1`
- **条件**: 洗碗机门已关闭
- **动作**: Home Connect: Set program and options
  - **设备 ID**: `a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6`
  - **作用于**: 活动程序
  - **程序**: Eco 50ºC
  - **按需静音**: 开

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Start the dishwasher when electricity is cheap"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.electricity_price
      below: 0.10
  conditions:
    - condition: state
      entity_id: binary_sensor.dishwasher_door
      state: "off"
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
  actions:
    - action: home_connect.set_program_and_options
      data:
        device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
        affects_to: active_program
        program: dishcare_dishwasher_program_eco_50
        dishcare_dishwasher_option_silence_on_demand: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
