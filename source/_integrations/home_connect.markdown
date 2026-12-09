---
description: 在 Home Assistant 中设置 Home Connect 集成的说明。
ha_release: '0.110'
ha_domain: home_connect
---

**Home Connect** {% term integration %} 集成允许用户通过[官方云 API](https://developer.home-connect.com) 接入支持 Bosch 和 Siemens Home Connect 标准的家用电器。

## 使用场景

- 监控家电的多个传感器，并基于这些传感器触发自动化。
- 从仪表盘启动家电上的程序。
- 监控家电的程序状态。
- 控制家电的灯光。
- 调整家电设置。

{% note %}
请注意，支持哪些功能取决于家电本身以及 API 权限。
{% endnote %}

## 支持的设备

你可以在 [Home Connect 网站](https://www.home-connect.com/global/smart-home-appliances)上找到有关支持设备的信息。

## 前提条件

1. 访问 [https://developer.home-connect.com](https://developer.home-connect.com) 并注册开发者账户。
2. 在注册过程中，在“Default Home Connect User Account for Testing”下输入你用于 Bosch/Siemens 原 Home Connect 应用的登录邮箱。
3. 前往 [Applications](https://developer.home-connect.com/applications) 页面并选择 [Register Application](https://developer.home-connect.com/application/add)：

- Application ID：Home Assistant（或任何对你有意义的名称）
- OAuth Flow：Authorization Code Grant Flow
- Redirect URI：`https://my.home-assistant.io/redirect/oauth`
- 前往 `https://my.home-assistant.io/` 并确保你的 Home Assistant URL 已在那里设置。例如：`http://homeassistant:8123/` 或 `http://homeassistant.local:8123`

4. 成功后，你将被重定向到 **Applications** 页面。为你的应用选择 **Details**。记下 client ID 和 secret——下一步会用到它们。然后退出 Home Connect 开发者门户。
5. 在 Home Assistant 中，找到 Home Connect 集成并启动它。系统会提示你创建[应用凭据（Application Credential）](/home-assistant/integrations/application_credentials)。除了上一步的 Client ID 和 Secret 之外，你还需要提供一个名称（可以是任意名称）。然后，按照 UI 中的步骤完成设置。

{% important %}

- 要更新家电程序列表，你可以在家电开启时重新加载 Home Connect 集成。如果重新加载未触发重新初始化过程，请在家电开启时重启 Home Assistant。
- 执行上述步骤后，请[退出登录](https://developer.home-connect.com/user/logout)你的 Home Connect 开发者账户。如果不这样做，下面的配置步骤将在 OAuth 认证期间失败，并显示消息 `“error”: “unauthorized_client”`。
- 提供的 Home Connect 用户账户邮箱地址**必须**全部为小写；否则将导致认证失败。
- 开发者门户中的所有更改需要 15 分钟才会生效。

{% endimportant %}

{% details "I have manually disabled My Home Assistant" %}

如果你的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，
你可以使用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

`<HOME_ASSISTANT_URL>` 必须与配置/认证过程中使用的 URL 相同。

内部示例：`http://192.168.0.2:8123/auth/external/callback`、`http://homeassistant.local:8123/auth/external/callback`。"

{% enddetails %}

{% include integrations/config_flow.md %}

集成配置将要求输入上面创建的 *Client ID* 和 *Client Secret*。详情请参阅[应用凭据（Application Credentials）](/home-assistant/integrations/application_credentials)。

## 支持的功能

{% note %}

- 实体的可用性取决于家电类型，但家电可能不支持其类型下的所有实体。
- 在所选或活动程序中可用之前，集成不会提供程序选项实体。
- 有些家电在关闭时不报告数据，因此在加载后，相应的实体不会出现在 Home Connect 集成中，直到家电被开启。
{% endnote %}

### 二进制传感器

{% details "List of binary sensors" %}

- **Connectivity**：
  - **描述**：显示家电的连接状态。
  - **可用性**：所有家电
- **Remote control**：
  - **描述**：指示远程控制是否已启用。
  - **可用性**：灶台、油烟机、烤箱、保温抽屉、洗碗机、洗衣机、干衣机、洗烘一体机
- **Remote start**：
  - **描述**：指示是否可以远程启动程序。
  - **可用性**：咖啡机、油烟机、烤箱、保温抽屉、洗碗机、洗衣机、干衣机、洗烘一体机
- **Local control**：
  - **描述**：指示家电当前是否正被用户物理控制。
  - **可用性**：咖啡机、灶台、油烟机、烤箱、保温抽屉、洗衣机、干衣机、洗烘一体机
- **Bottle cooler door**：
  - **描述**：指示奶瓶冷藏室门是否打开。
  - **可用性**：冷藏冷冻箱、冰箱
- **Common chiller door**：
  - **描述**：指示公共冷藏室门是否打开。
  - **可用性**：冷藏冷冻箱、冰箱
- **Chiller door**：
  - **描述**：指示冷藏室门是否打开。
  - **可用性**：冷藏冷冻箱、冰箱
- **Left chiller door**：
  - **描述**：指示左侧冷藏室门是否打开。
  - **可用性**：冷藏冷冻箱、冰箱
- **Right chiller door**：
  - **描述**：指示右侧冷藏室门是否打开。
  - **可用性**：冷藏冷冻箱、冰箱
- **Flex compartment door**：
  - **描述**：指示 flex 冷藏室门是否打开。
  - **可用性**：冷藏冷冻箱
- **Freezer door**：
  - **描述**：指示冷冻室门是否打开。
  - **可用性**：冷冻箱、冷藏冷冻箱
- **Refrigerator door**：
  - **描述**：指示冰箱门是否打开。
  - **可用性**：冷藏冷冻箱、冰箱
- **Wine compartment door**：
  - **描述**：指示酒柜室门是否打开。
  - **可用性**：酒柜
- **Battery charging state**：
  - **描述**：描述家电是在充电还是放电。
  - **可用性**：清洁机器人
- **Charging connection**：
  - **描述**：指示家电是已连接还是已断开。
  - **可用性**：清洁机器人

{% enddetails %}

### 按钮

{% details "List of buttons" %}

- **Stop program**：
  - **描述**：停止活动程序。
  - **可用性**：所有带程序的家电
- **Pause program**
  - **描述**：暂停活动程序。
  - **可用性**：烤箱、清洁机器人、洗衣机、干衣机、洗烘一体机
- **Resume program**
  - **描述**：恢复已暂停的程序。
  - **可用性**：烤箱、清洁机器人、洗碗机、洗衣机、干衣机、洗烘一体机
- **Open door**
  - **描述**：打开家电的门。
  - **可用性**：烤箱、冷冻箱、冷藏冷冻箱、冰箱
- **Partial open door**
  - **描述**：部分打开家电的门。
  - **可用性**：烤箱

{% enddetails %}

### 空调（Climate）

{% details "List of climate entities" %}

- **Air conditioner**：
  - **描述**：控制空调设备。
  - **可用性**：空调
  - **控制项**：
    - 目标温度
    - 活动程序：HVAC 模式 + 预设模式
    - 风速模式：风扇速度
 
{% enddetails %}
### 风扇

{% details "List of fan entities" %}

- **Air conditioner**：
  - **描述**：控制空调设备的风扇速度。
  - **可用性**：空调
  - **控制项**：风扇速度百分比、风扇速度模式

{% enddetails %}

### 灯光

{% details "List of light entities" %}

- **Internal light**：
  - **描述**：控制制冷设备的内部灯光。
  - **可用性**：冷冻箱、冷藏冷冻箱、冰箱、酒柜
  - **控制项**：开/关、亮度
- **External light**：
  - **描述**：控制制冷设备的外部灯光。
  - **可用性**：冷冻箱、冷藏冷冻箱、冰箱、酒柜
  - **控制项**：开/关、亮度
- **Functional light**：
  - **描述**：控制油烟机的功能照明。
  - **可用性**：油烟机
  - **控制项**：开/关、亮度
- **Ambient light**：
  - **描述**：控制家电的环境照明。
  - **可用性**：油烟机、洗碗机
  - **控制项**：开/关、亮度、HSV、RGB

{% enddetails %}

### 数字（Number）

{% details "List of number entities" %}

#### 设置

- **Alarm clock**
  - **描述**：设置闹钟。
  - **可用性**：灶台、烤箱
- **Refrigerator setpoint temperature**：
  - **描述**：设置冰箱温度。
  - **可用性**：冷藏冷冻箱、冰箱
- **Freezer setpoint temperature**：
  - **描述**：设置冷冻室温度。
  - **可用性**：冷冻箱、冷藏冷冻箱
- **Bottle cooler setpoint temperature**：
  - **描述**：设置奶瓶冷藏室温度。
  - **可用性**：冷藏冷冻箱、冰箱
- **Chiller setpoint temperature**：
  - **描述**：设置冷藏室温度。
  - **可用性**：冷藏冷冻箱、冰箱
- **Left Chiller setpoint temperature**：
  - **描述**：设置左侧冷藏室温度。
  - **可用性**：冷藏冷冻箱、冰箱
- **Right Chiller setpoint temperature**：
  - **描述**：设置右侧冷藏室温度。
  - **可用性**：冷藏冷冻箱、冰箱
- **Wine compartment setpoint temperature**：
  - **描述**：设置酒柜室温度。
  - **可用性**：酒柜
- **Wine compartment 2 setpoint temperature**：
  - **描述**：设置第二个酒柜室温度。
  - **可用性**：酒柜
- **Wine compartment 3 setpoint temperature**：
  - **描述**：设置第三个酒柜室温度。
  - **可用性**：酒柜
- **Color temperature percent**：
  - **描述**：以百分比设置功能照明的色温（暖光：0 %，冷光：100 %）。要使用它，必须将色温选择实体设置为 `custom`。
  - **可用性**：油烟机
- **i-Dos 1 Base Level**：
  - **描述**：设置 i-Dos 内容 1 的基础投放量。
  - **可用性**：洗衣机、洗烘一体机
- **i-Dos 2 Base Level**：
  - **描述**：设置 i-Dos 内容 2 的基础投放量。
  - **可用性**：洗衣机、洗烘一体机

#### 程序选项

- **Duration**：
  - **描述**：定义程序的运行时间。之后，家电将停止。
  - **可用性**：烤箱
- **Start in relative**：
  - **描述**：定义程序应何时启动，以从现在起的秒数表示。
  - **可用性**：烤箱、洗碗机
- **Finish in relative**：
  - **描述**：定义程序应何时结束，以从现在起的秒数表示。
  - **可用性**：干衣机、洗衣机、洗烘一体机
- **Fill quantity**：
  - **描述**：描述咖啡机程序中使用的水量（毫升）。
  - **可用性**：咖啡机
- **Setpoint temperature**（烤箱）：
  - **描述**：定义目标腔体温度，烤箱将保持该温度。
  - **可用性**：烤箱
- **Setpoint temperature**（空调）：
  - **描述**：定义目标温度，空调将保持该温度。
  - **可用性**：空调

{% enddetails %}

### 选择（Select）

{% details "List of select entities" %}

#### 程序

- **Active program**：
  - **描述**：表示家电的活动程序，选择一个选项将启动该程序。
  - **可用性**：所有带程序的家电
- **Selected program**：
  - **描述**：表示家电的所选程序，选择一个选项将选中该程序。
  - **可用性**：所有带程序的家电

{% details "Program options" %}
两个实体都可以使用这些选项，但这些选项的可用性取决于家电。

- **Clean all**：`consumer_products_cleaning_robot_program_cleaning_clean_all`
- **Clean map**：`consumer_products_cleaning_robot_program_cleaning_clean_map`
- **Go home**：`consumer_products_cleaning_robot_program_basic_go_home`
- **Ristretto**：`consumer_products_coffee_maker_program_beverage_ristretto`
- **Espresso**：`consumer_products_coffee_maker_program_beverage_espresso`
- **Espresso doppio**：`consumer_products_coffee_maker_program_beverage_espresso_doppio`
- **Coffee**：`consumer_products_coffee_maker_program_beverage_coffee`
- **Coffee pot**：`consumer_products_coffee_maker_program_beverage_coffee_pot`
- **XL coffee**：`consumer_products_coffee_maker_program_beverage_x_l_coffee`
- **Caffe grande**：`consumer_products_coffee_maker_program_beverage_caffe_grande`
- **Espresso macchiato**：`consumer_products_coffee_maker_program_beverage_espresso_macchiato`
- **Cappuccino**：`consumer_products_coffee_maker_program_beverage_cappuccino`
- **Latte macchiato**：`consumer_products_coffee_maker_program_beverage_latte_macchiato`
- **Caffe latte**：`consumer_products_coffee_maker_program_beverage_caffe_latte`
- **Milk froth**：`consumer_products_coffee_maker_program_beverage_milk_froth`
- **Warm milk**：`consumer_products_coffee_maker_program_beverage_warm_milk`
- **Kleiner brauner**：`consumer_products_coffee_maker_program_coffee_world_kleiner_brauner`
- **Grosser brauner**：`consumer_products_coffee_maker_program_coffee_world_grosser_brauner`
- **Verlaengerter**：`consumer_products_coffee_maker_program_coffee_world_verlaengerter`
- **Verlaengerter braun**：`consumer_products_coffee_maker_program_coffee_world_verlaengerter_braun`
- **Wiener melange**：`consumer_products_coffee_maker_program_coffee_world_wiener_melange`
- **Flat white**：`consumer_products_coffee_maker_program_coffee_world_flat_white`
- **Cortado**：`consumer_products_coffee_maker_program_coffee_world_cortado`
- **Cafe cortado**：`consumer_products_coffee_maker_program_coffee_world_cafe_cortado`
- **Cold brew**：`consumer_products_coffee_maker_program_coffee_world_cold_brew`
- **Cold brew macchiato**：`consumer_products_coffee_maker_program_coffee_world_cold_brew_macchiato`
- **Cafe con leche**：`consumer_products_coffee_maker_program_coffee_world_cafe_con_leche`
- **Cafe au lait**：`consumer_products_coffee_maker_program_coffee_world_cafe_au_lait`
- **Doppio**：`consumer_products_coffee_maker_program_coffee_world_doppio`
- **Kaapi**：`consumer_products_coffee_maker_program_coffee_world_kaapi`
- **Koffie verkeerd**：`consumer_products_coffee_maker_program_coffee_world_koffie_verkeerd`
- **Galao**：`consumer_products_coffee_maker_program_coffee_world_galao`
- **Garoto**：`consumer_products_coffee_maker_program_coffee_world_garoto`
- **Americano**：`consumer_products_coffee_maker_program_coffee_world_americano`
- **Red eye**：`consumer_products_coffee_maker_program_coffee_world_red_eye`
- **Slow brew**：`consumer_products_coffee_maker_program_coffee_world_slow_brew`
- **Black eye**：`consumer_products_coffee_maker_program_coffee_world_black_eye`
- **Dead eye**：`consumer_products_coffee_maker_program_coffee_world_dead_eye`
- **My coffee 1**：`consumer_products_coffee_maker_program_my_coffee_my_coffee_1`
- **My coffee 2**：`consumer_products_coffee_maker_program_my_coffee_my_coffee_2`
- **My coffee 3**：`consumer_products_coffee_maker_program_my_coffee_my_coffee_3`
- **My coffee 4**：`consumer_products_coffee_maker_program_my_coffee_my_coffee_4`
- **My coffee 5**：`consumer_products_coffee_maker_program_my_coffee_my_coffee_5`
- **My coffee 6**：`consumer_products_coffee_maker_program_my_coffee_my_coffee_6`
- **My coffee 7**：`consumer_products_coffee_maker_program_my_coffee_my_coffee_7`
- **My coffee 8**：`consumer_products_coffee_maker_program_my_coffee_my_coffee_8`
- **Hot water**：`consumer_products_coffee_maker_program_beverage_hot_water`
- **Appliance off rinsing**：`consumer_products_coffee_maker_program_cleaning_modes_appliance_off_rinsing`
- **Appliance on rinsing**：`consumer_products_coffee_maker_program_cleaning_modes_appliance_on_rinsing`
- **Auto clean**：`consumer_products_coffee_maker_program_cleaning_modes_auto_clean`
- **Auto descale**：`consumer_products_coffee_maker_program_cleaning_modes_auto_descale`
- **Calc'N'Clean**：`consumer_products_coffee_maker_program_cleaning_modes_calc_n_clean`
- **Clean**：`consumer_products_coffee_maker_program_cleaning_modes_clean`
- **Clean brewing unit manually**：`consumer_products_coffee_maker_program_cleaning_modes_clean_brewing_unit_manually`
- **Clean brewing unit manually detailed**：`consumer_products_coffee_maker_program_cleaning_modes_clean_brewing_unit_manually_detailed`
- **Clean outlet manually**：`consumer_products_coffee_maker_program_cleaning_modes_clean_outlet_manually`
- **Descale**：`consumer_products_coffee_maker_program_cleaning_modes_descale`
- **Frost protection**：`consumer_products_coffee_maker_program_cleaning_modes_frost_protection`
- **Remove water filter**：`consumer_products_coffee_maker_program_cleaning_modes_remove_water_filter`
- **Replace water filter**：`consumer_products_coffee_maker_program_cleaning_modes_replace_water_filter`
- **Rinse milk system**：`consumer_products_coffee_maker_program_cleaning_modes_rinse_milk_system`
- **Pre_rinse**：`dishcare_dishwasher_program_pre_rinse`
- **Auto 1**：`dishcare_dishwasher_program_auto_1`
- **Auto 2**：`dishcare_dishwasher_program_auto_2`
- **Auto 3**：`dishcare_dishwasher_program_auto_3`
- **Eco 50ºC**：`dishcare_dishwasher_program_eco_50`
- **Quick 45ºC**：`dishcare_dishwasher_program_quick_45`
- **Intensive 70ºC**：`dishcare_dishwasher_program_intensiv_70`
- **Normal 65ºC**：`dishcare_dishwasher_program_normal_65`
- **Glass 40ºC**：`dishcare_dishwasher_program_glas_40`
- **Glass care**：`dishcare_dishwasher_program_glass_care`
- **Glass shine**：`dishcare_dishwasher_program_glass_shine`
- **Night wash**：`dishcare_dishwasher_program_night_wash`
- **Quick 65ºC**：`dishcare_dishwasher_program_quick_65`
- **Quick D**：`dishcare_dishwasher_program_quick_d`
- **Normal 45ºC**：`dishcare_dishwasher_program_normal_45`
- **Intensive 45ºC**：`dishcare_dishwasher_program_intensiv_45`
- **Auto half load**：`dishcare_dishwasher_program_auto_half_load`
- **Intensive power**：`dishcare_dishwasher_program_intensiv_power`
- **Intensive fixed zone**：`dishcare_dishwasher_program_intensive_fixed_zone`
- **Magic daily**：`dishcare_dishwasher_program_magic_daily`
- **Super 60ºC**：`dishcare_dishwasher_program_super_60`
- **Kurz 60ºC**：`dishcare_dishwasher_program_kurz_60`
- **Intelligent**：`dishcare_dishwasher_program_learning_dishwasher`
- **Express sparkle 65ºC**：`dishcare_dishwasher_program_express_sparkle_65`
- **Machine care**：`dishcare_dishwasher_program_machine_care`
- **Max efficient**：`dishcare_dishwasher_program_max_efficient`
- **Steam fresh**：`dishcare_dishwasher_program_steam_fresh`
- **Maximum cleaning**：`dishcare_dishwasher_program_maximum_cleaning`
- **Mixed load**：`dishcare_dishwasher_program_mixed_load`
- **Active clean**：`heating_ventilation_air_conditioning_air_conditioner_program_active_clean`
- **Auto**：`heating_ventilation_air_conditioning_air_conditioner_program_auto`
- **Cool**：`heating_ventilation_air_conditioning_air_conditioner_program_cool`
- **Dry**：`heating_ventilation_air_conditioning_air_conditioner_program_dry`
- **Fan**：`heating_ventilation_air_conditioning_air_conditioner_program_fan`
- **Heat**：`heating_ventilation_air_conditioning_air_conditioner_program_heat`
- **Cotton**：`laundry_care_dryer_program_cotton`
- **Synthetic**：`laundry_care_dryer_program_synthetic`
- **Mix**：`laundry_care_dryer_program_mix`
- **Blankets**：`laundry_care_dryer_program_blankets`
- **Business shirts**：`laundry_care_dryer_program_business_shirts`
- **Down feathers**：`laundry_care_dryer_program_down_feathers`
- **Hygiene**：`laundry_care_dryer_program_hygiene`
- **Jeans**：`laundry_care_dryer_program_jeans`
- **Outdoor**：`laundry_care_dryer_program_outdoor`
- **Synthetic refresh**：`laundry_care_dryer_program_synthetic_refresh`
- **Towels**：`laundry_care_dryer_program_towels`
- **Delicates**：`laundry_care_dryer_program_delicates`
- **Super 40ºC**：`laundry_care_dryer_program_super_40`
- **Shirts 15ºC**：`laundry_care_dryer_program_shirts_15`
- **Pillow**：`laundry_care_dryer_program_pillow`
- **Anti shrink**：`laundry_care_dryer_program_anti_shrink`
- **My drying time**：`laundry_care_dryer_program_my_time_my_drying_time`
- **Cold (variable time)**：`laundry_care_dryer_program_time_cold`
- **Warm (variable time)**：`laundry_care_dryer_program_time_warm`
- **In basket**：`laundry_care_dryer_program_in_basket`
- **Cold (20 min)**：`laundry_care_dryer_program_time_cold_fix_time_cold_20`
- **Cold (30 min)**：`laundry_care_dryer_program_time_cold_fix_time_cold_30`
- **Cold (60 min)**：`laundry_care_dryer_program_time_cold_fix_time_cold_60`
- **Warm (30 min)**：`laundry_care_dryer_program_time_warm_fix_time_warm_30`
- **Warm (40 min)**：`laundry_care_dryer_program_time_warm_fix_time_warm_40`
- **Warm (60 min)**：`laundry_care_dryer_program_time_warm_fix_time_warm_60`
- **Dessous**：`laundry_care_dryer_program_dessous`
- **Air fluff**：`laundry_care_dryer_program_time_cold_air_fluff`
- **Bed linens**：`laundry_care_dryer_program_bedlinens`
- **Business shirts - Easy iron**：`laundry_care_dryer_program_business_shirts_easy_iron`
- **Cold refresh**：`laundry_care_dryer_program_cold_refresh_cold_refresh_cold_refresh`
- **Cold refresh - 1 piece**：`laundry_care_dryer_program_cold_refresh_1_piece`
- **Cold refresh - 5 pieces**：`laundry_care_dryer_program_cold_refresh_5_piece`
- **Cold refresh - Business**：`laundry_care_dryer_program_cold_refresh_business`
- **Connected dry**：`laundry_care_dryer_program_connected_dry`
- **Cotton eco**：`laundry_care_dryer_program_cotton_cotton_eco`
- **Cotton eco 40/60ºC**：`laundry_care_dryer_program_cotton_eco_4060`
- **Depth care**：`laundry_care_dryer_program_maintenance_care_2_maintenance_care_2_depth_care`
- **Easy care**：`laundry_care_dryer_program_easy_care_easy_care`
- **Quick care**：`laundry_care_dryer_program_maintenance_care_1_maintenance_care_1_quick_care`
- **Sportswear**：`laundry_care_dryer_program_outdoor_sportswear`
- **Wool basket**：`laundry_care_dryer_program_in_basket_wool_basket`
- **Wool finish**：`laundry_care_dryer_program_wool_finish`
- **Automatic**：`cooking_common_program_hood_automatic`
- **Venting**：`cooking_common_program_hood_venting`
- **Delayed shut off**：`cooking_common_program_hood_delayed_shut_off`
- **Interval**：`cooking_common_program_hood_interval`
- **Frying sensor mode**：`cooking_hob_program_frying_sensor_mode`
- **Power level mode**：`cooking_hob_program_power_level_mode`
- **Power move mode**：`cooking_hob_program_power_move_mode`
- **2D hot air**：`cooking_oven_program_heating_mode_2_d_hot_air`
- **3D hot air**：`cooking_oven_program_heating_mode_3_d_hot_air`
- **Air fry**：`cooking_oven_program_heating_mode_air_fry`
- **Grill (large area)**：`cooking_oven_program_heating_mode_grill_large_area`
- **Full surface grill**：`cooking_oven_program_heating_mode_full_surface_grill`
- **Grill (small area)**：`cooking_oven_program_heating_mode_grill_small_area`
- **预热**：`cooking_oven_program_heating_mode_pre_heating`
- **热风**：`cooking_oven_program_heating_mode_hot_air`
- **热风节能**：`cooking_oven_program_heating_mode_hot_air_eco`
- **热风轻柔**：`cooking_oven_program_heating_mode_hot_air_gentle`
- **热风烧烤**：`cooking_oven_program_heating_mode_hot_air_grilling`
- **上下加热**：`cooking_oven_program_heating_mode_top_bottom_heating`
- **上下加热节能**：`cooking_oven_program_heating_mode_top_bottom_heating_eco`
- **底部加热**：`cooking_oven_program_heating_mode_bottom_heating`
- **面包烘焙**：`cooking_oven_program_heating_mode_bread_baking`
- **披萨模式**：`cooking_oven_program_heating_mode_pizza_setting`
- **慢烤**：`cooking_oven_program_heating_mode_slow_cook`
- **加强热**：`cooking_oven_program_heating_mode_intensive_heat`
- **保温**：`cooking_oven_program_heating_mode_keep_warm`
- **静置**：`cooking_oven_program_heating_mode_let_rest`
- **预热烤盘**：`cooking_oven_program_heating_mode_preheat_ovenware`
- **冷冻食品专用升温**：`cooking_oven_program_heating_mode_frozen_heatup_special`
- **干燥**：`cooking_oven_program_heating_mode_desiccation`
- **解冻**：`cooking_oven_program_heating_mode_defrost`
- **面团发酵**（加热模式）：`cooking_oven_program_heating_mode_dough_proving`
- **发酵**：`cooking_oven_program_heating_mode_proof`
- **热风 + 30 RH**：`cooking_oven_program_heating_mode_hot_air_30_steam`
- **热风 + 60 RH**：`cooking_oven_program_heating_mode_hot_air_60_steam`
- **热风 + 80 RH**：`cooking_oven_program_heating_mode_hot_air_80_steam`
- **热风 + 100 RH**：`cooking_oven_program_heating_mode_hot_air_100_steam`
- **安息日程序**：`cooking_oven_program_heating_mode_sabbath_programme`
- **90 瓦**：`cooking_oven_program_microwave_90_watt`
- **180 瓦**：`cooking_oven_program_microwave_180_watt`
- **360 瓦**：`cooking_oven_program_microwave_360_watt`
- **450 瓦**：`cooking_oven_program_microwave_450_watt`
- **600 瓦**：`cooking_oven_program_microwave_600_watt`
- **900 瓦**：`cooking_oven_program_microwave_900_watt`
- **1000 瓦**：`cooking_oven_program_microwave_1000_watt`
- **最大**：`cooking_oven_program_microwave_max`
- **蒸汽模式**：`cooking_oven_program_steam_modes_steam`
- **面团发酵**（蒸汽模式）：`cooking_oven_program_steam_modes_dough_proving`
- **再加热**：`cooking_oven_program_steam_modes_reheat`
- **保温抽屉**：`cooking_oven_program_heating_mode_warming_drawer`
- **排水**：`cooking_oven_program_cleaning_draining`
- **烘干**：`cooking_oven_program_cleaning_drying`
- **生态分解（Ecolysis）**：`cooking_oven_program_cleaning_ecolysis`
- **自动蒸汽校准**：`cooking_oven_program_cleaning_modes_auto_steam_calibration`
- **高温分解（Pyrolysis）**：`cooking_oven_program_cleaning_pyrolysis`
- **去骨猪颈肉**：`cooking_oven_program_dish_automatic_conv_steam_boneless_pork_neck_joint`
- **禽肉解冻**：`cooking_oven_program_dish_automatic_microwave_gefluegelteile_auftauen`
- **鸡肉块**：`cooking_oven_program_dish_automatic_microwave_haehnchenteile`
- **炸薯条**：`cooking_oven_program_dish_automatic_microwave_pommes_frites`
- **鹅胸**：`cooking_oven_program_dish_recommendation_conv_meat_probe_goose_breast`
- **去骨猪颈肉（推荐）**：`cooking_oven_program_dish_recommendation_conv_steam_meat_probe_boneless_pork_neck_joint`
- **火鸡胸**：`cooking_oven_program_dish_recommendation_conv_steam_meat_probe_turkey_breast`
- **半熟面包卷或法棍**：`cooking_oven_program_dish_recommendation_conv_steam_part_cooked_bread_rolls_or_baguette`
- **西兰花**：`cooking_oven_program_dish_recommendation_full_steam_broccoli`
- **续煮**：`cooking_oven_program_dish_subsequent_cooking`
- **继续烹饪**：`cooking_oven_program_subsequent_mode_continue_cooking`
- **保温（后续）**：`cooking_oven_program_subsequent_mode_keep_warm`
- **静置**：`cooking_oven_program_subsequent_mode_leave_to_rest`
- **微波（后续）**：`cooking_oven_program_subsequent_mode_microwave`
- **自动 30ºC**：`laundry_care_washer_program_auto_30`
- **自动 40ºC**：`laundry_care_washer_program_auto_40`
- **自动 60ºC**：`laundry_care_washer_program_auto_60`
- **雪纺**：`laundry_care_washer_program_chiffon`
- **棉织物**：`laundry_care_washer_program_cotton`
- **棉织物彩色**：`laundry_care_washer_program_cotton_colour`
- **棉织物节能**：`laundry_care_washer_program_cotton_cotton_eco`
- **棉织物节能 40/60ºC**：`laundry_care_washer_program_cotton_eco_4060`
- **窗帘**：`laundry_care_washer_program_curtains`
- **深色衣物**：`laundry_care_washer_program_dark_wash`
- **精细丝绸**：`laundry_care_washer_program_delicates_silk`
- **内衣**：`laundry_care_washer_program_dessous`
- **羽绒被**：`laundry_care_washer_program_down_duvet_duvet`
- **滚筒清洁**：`laundry_care_washer_program_drum_clean`
- **免烫**：`laundry_care_washer_program_easy_care`
- **卫生洗**：`laundry_care_washer_program_hygiene_plus`
- **混合**：`laundry_care_washer_program_mix`
- **混合夜间洗**：`laundry_care_washer_program_mix_night_wash`
- **防雨（Monsoon）**：`laundry_care_washer_program_monsoon`
- **我的时间（My time）**：`laundry_care_washer_program_my_time`
- **户外**：`laundry_care_washer_program_outdoor`
- **毛绒玩具**：`laundry_care_washer_program_plush_toy`
- **强力快速 <59 分钟**：`laundry_care_washer_program_power_speed_59`
- **漂洗**：`laundry_care_washer_program_rinse`
- **漂洗/脱水/排水**：`laundry_care_washer_program_rinse_rinse_spin_drain`
- **敏感洗**：`laundry_care_washer_program_sensitive`
- **衬衫/罩衫**：`laundry_care_washer_program_shirts_blouses`
- **脱水/排水**：`laundry_care_washer_program_spin_drain`
- **蒸汽护理**：`laundry_care_washer_program_steaming_steaming`
- **运动健身**：`laundry_care_washer_program_sport_fitness`
- **运动鞋**：`laundry_care_washer_program_sport_shoes`
- **毛巾**：`laundry_care_washer_program_towels`
- **超快 15 分钟**：`laundry_care_washer_program_super_153045_super_15`
- **超快 15/30 分钟**：`laundry_care_washer_program_super_153045_super_1530`
- **超快 30 分钟**：`laundry_care_washer_program_super_153045_super_30`
- **洗烘一体（60 分钟）**：`laundry_care_washer_program_wash_and_dry_60`
- **洗烘一体（90 分钟）**：`laundry_care_washer_program_wash_and_dry_90`
- **防水**：`laundry_care_washer_program_water_proof`
- **羊毛**：`laundry_care_washer_program_wool`
- **棉织物**：`laundry_care_washer_dryer_program_cotton`
- **棉织物节能 40/60ºC**：`laundry_care_washer_dryer_program_cotton_eco_4060`
- **精细丝绸**：`laundry_care_washer_dryer_program_delicates_silk`
- **滚筒护理**：`laundry_care_washer_dryer_program_drum_clean_and_dry_drum_care`
- **混合**：`laundry_care_washer_dryer_program_mix`
- **免烫**：`laundry_care_washer_dryer_program_easy_care`
- **漂洗**：`laundry_care_washer_dryer_program_rinse`
- **敏感洗**：`laundry_care_washer_dryer_program_sensitive`
- **脱水**：`laundry_care_washer_dryer_program_spin`
- **洗烘一体（60 分钟）**：`laundry_care_washer_dryer_program_wash_and_dry_60`
- **洗烘一体（90 分钟）**：`laundry_care_washer_dryer_program_wash_and_dry_90`
- **羊毛**：`laundry_care_washer_dryer_program_wool`

{% enddetails %}

#### 设置

- **当前地图**：
  - **描述**：表示清洁机器人当前选定的地图。
  - **可用性**：清洁机器人
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **临时地图**：`consumer_products_cleaning_robot_option_reference_map_id_temp_map`
    - **地图 1**：`consumer_products_cleaning_robot_option_reference_map_id_map_1`
    - **地图 2**：`consumer_products_cleaning_robot_option_reference_map_id_map_2`
    - **地图 3**：`consumer_products_cleaning_robot_option_reference_map_id_map_3`

    </details>
- **功能灯色温**：
  - **描述**：表示功能灯的色温。
  - **可用性**：抽油烟机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **自定义**：`cooking_hood_enum_type_color_temperature_custom`
    - **暖**：`cooking_hood_enum_type_color_temperature_warm`
    - **暖至中性**：`cooking_hood_enum_type_color_temperature_warm_to_neutral`
    - **中性**：`cooking_hood_enum_type_color_temperature_neutral`
    - **中性至冷**：`cooking_hood_enum_type_color_temperature_neutral_to_cold`
    - **冷**：`cooking_hood_enum_type_color_temperature_cold`

    </details>
- **氛围灯颜色**：
  - **描述**：表示氛围灯的颜色。
  - **可用性**：抽油烟机、洗碗机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **自定义**：`b_s_h_common_enum_type_ambient_light_color_custom_color`
    - **1**：`b_s_h_common_enum_type_ambient_light_color_color_1`
    - ...
    - **99**：`b_s_h_common_enum_type_ambient_light_color_color_99`

    </details>

#### 程序选项
- **参考地图 ID**：
  - **描述**：定义要使用的参考地图。
  - **可用性**：清洁机器人
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **临时地图**：`consumer_products_cleaning_robot_option_reference_map_id_temp_map`
    - **地图 1**：`consumer_products_cleaning_robot_option_reference_map_id_map_1`
    - **地图 2**：`consumer_products_cleaning_robot_option_reference_map_id_map_2`
    - **地图 3**：`consumer_products_cleaning_robot_option_reference_map_id_map_3`

    </details>
- **清洁模式**：
  - **描述**：定义首选的清洁模式。
  - **可用性**：清洁机器人
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **静音**：`consumer_products_cleaning_robot_enum_type_cleaning_modes_silent`
    - **标准**：`consumer_products_cleaning_robot_enum_type_cleaning_modes_standard`
    - **强力**：`consumer_products_cleaning_robot_enum_type_cleaning_modes_power`
    - **智能模式**：`consumer_products_cleaning_robot_enum_type_cleaning_mode_intelligent_mode`
    - **仅吸尘**：`consumer_products_cleaning_robot_enum_type_cleaning_mode_vacuum_only`
    - **仅拖地**：`consumer_products_cleaning_robot_enum_type_cleaning_mode_mop_only`
    - **吸尘并拖地**：`consumer_products_cleaning_robot_enum_type_cleaning_mode_vacuum_and_mop`
    - **吸尘后拖地**：`consumer_products_cleaning_robot_enum_type_cleaning_mode_mop_after_vacuum`

    </details>
- **吸力**：
  - **描述**：定义吸力大小。
  - **可用性**：清洁机器人
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **静音**：`consumer_products_cleaning_robot_enum_type_suction_power_silent`
    - **标准**：`consumer_products_cleaning_robot_enum_type_suction_power_standard`
    - **最大**：`consumer_products_cleaning_robot_enum_type_suction_power_max`

    </details>
- **咖啡豆用量**：
  - **描述**：表示咖啡机程序中使用的咖啡豆用量。
  - **可用性**：咖啡机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **非常淡**：`consumer_products_coffee_maker_enum_type_bean_amount_very_mild`
    - **淡**：`consumer_products_coffee_maker_enum_type_bean_amount_mild`
    - **淡 +**：`consumer_products_coffee_maker_enum_type_bean_amount_mild_plus`
    - **正常**：`consumer_products_coffee_maker_enum_type_bean_amount_normal`
    - **正常 +**：`consumer_products_coffee_maker_enum_type_bean_amount_normal_plus`
    - **浓**：`consumer_products_coffee_maker_enum_type_bean_amount_strong`
    - **浓 +**：`consumer_products_coffee_maker_enum_type_bean_amount_strong_plus`
    - **非常浓**：`consumer_products_coffee_maker_enum_type_bean_amount_very_strong`
    - **非常浓 +**：`consumer_products_coffee_maker_enum_type_bean_amount_very_strong_plus`
    - **特浓**：`consumer_products_coffee_maker_enum_type_bean_amount_extra_strong`
    - **双份**：`consumer_products_coffee_maker_enum_type_bean_amount_double_shot`
    - **双份 +**：`consumer_products_coffee_maker_enum_type_bean_amount_double_shot_plus`
    - **双份 ++**：`consumer_products_coffee_maker_enum_type_bean_amount_double_shot_plus_plus`
    - **三份**：`consumer_products_coffee_maker_enum_type_bean_amount_triple_shot`
    - **三份 +**：`consumer_products_coffee_maker_enum_type_bean_amount_triple_shot_plus`
    - **咖啡粉**：`consumer_products_coffee_maker_enum_type_bean_amount_coffee_ground`

    </details>
- **咖啡温度**：
  - **描述**：表示咖啡机程序中使用的咖啡温度。
  - **可用性**：咖啡机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **88ºC**：`consumer_products_coffee_maker_enum_type_coffee_temperature_88_c`
    - **90ºC**：`consumer_products_coffee_maker_enum_type_coffee_temperature_90_c`
    - **92ºC**：`consumer_products_coffee_maker_enum_type_coffee_temperature_92_c`
    - **94ºC**：`consumer_products_coffee_maker_enum_type_coffee_temperature_94_c`
    - **95ºC**：`consumer_products_coffee_maker_enum_type_coffee_temperature_95_c`
    - **96ºC**：`consumer_products_coffee_maker_enum_type_coffee_temperature_96_c`

    </details>
- **咖啡豆容器**：
  - **描述**：定义首选的咖啡豆容器。
  - **可用性**：咖啡机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **左**：`consumer_products_coffee_maker_enum_type_bean_container_selection_right`
    - **右**：`consumer_products_coffee_maker_enum_type_bean_container_selection_left`

    </details>
- **水流速率**：
  - **描述**：定义水与咖啡的接触时间。时长越长，咖啡浓度越高。
  - **可用性**：咖啡机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **正常**：`consumer_products_coffee_maker_enum_type_flow_rate_normal`
    - **浓郁**：`consumer_products_coffee_maker_enum_type_flow_rate_intense`
    - **特浓郁**：`consumer_products_coffee_maker_enum_type_flow_rate_intense_plus`

    </details>
- **咖啡牛奶比例**：
  - **描述**：定义牛奶的用量。
  - **可用性**：咖啡机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **10%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_10_percent`
    - **20%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_20_percent`
    - **25%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_25_percent`
    - **30%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_30_percent`
    - **40%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_40_percent`
    - **50%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_50_percent`
    - **55%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_55_percent`
    - **60%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_60_percent`
    - **65%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_65_percent`
    - **67%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_67_percent`
    - **70%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_70_percent`
    - **75%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_75_percent`
    - **80%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_80_percent`
    - **85%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_85_percent`
    - **90%**：`consumer_products_coffee_maker_enum_type_coffee_milk_ratio_90_percent`

    </details>
- **热水温度**：
  - **描述**：定义适合茶叶类型的水温。
  - **可用性**：咖啡机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **白茶**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_white_tea`
    - **绿茶**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_green_tea`
    - **红茶**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_black_tea`
    - **50ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_50_c`
    - **55ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_55_c`
    - **60ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_60_c`
    - **65ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_65_c`
    - **70ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_70_c`
    - **75ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_75_c`
    - **80ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_80_c`
    - **85ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_85_c`
    - **90ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_90_c`
    - **95ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_95_c`
    - **97ºC**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_97_c`
    - **122ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_122_f`
    - **131ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_131_f`
    - **140ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_140_f`
    - **149ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_149_f`
    - **158ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_158_f`
    - **167ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_167_f`
    - **176ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_176_f`
    - **185ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_185_f`
    - **194ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_194_f`
    - **203ºF**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_203_f`
    - **最大**：`consumer_products_coffee_maker_enum_type_hot_water_temperature_max`

    </details>
- **烘干目标**：
  - **描述**：描述烘干机程序的烘干目标。
  - **可用性**：烘干机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **熨烫干**：`laundry_care_dryer_enum_type_drying_target_iron_dry`
    - **轻柔干**：`laundry_care_dryer_enum_type_drying_target_gentle_dry`
    - **收纳干**：`laundry_care_dryer_enum_type_drying_target_cupboard_dry`
    - **收纳干加强**：`laundry_care_dryer_enum_type_drying_target_cupboard_dry_plus`
    - **特别干**：`laundry_care_dryer_enum_type_drying_target_extra_dry`

    </details>
- **排风档位**：
  - **描述**：定义所需的风扇设置。
  - **可用性**：抽油烟机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **风扇关闭** `cooking_hood_enum_type_stage_fan_off`
    - **风扇档位 1** `cooking_hood_enum_type_stage_fan_stage_01`
    - **风扇档位 2** `cooking_hood_enum_type_stage_fan_stage_02`
    - **风扇档位 3** `cooking_hood_enum_type_stage_fan_stage_03`
    - **风扇档位 4** `cooking_hood_enum_type_stage_fan_stage_04`
    - **风扇档位 5** `cooking_hood_enum_type_stage_fan_stage_05`

    </details>
- **强排档位**：
  - **描述**：定义强排（intensive）设置。
  - **可用性**：抽油烟机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>
  
    - **强排关闭**：`cooking_hood_enum_type_intensive_stage_intensive_stage_off`
    - **强排档位 1**：`cooking_hood_enum_type_intensive_stage_intensive_stage1`
    - **强排档位 2**：`cooking_hood_enum_type_intensive_stage_intensive_stage2`

    </details>
- **保温档位**：
  - **描述**：定义保温抽屉的档位。
  - **可用性**：烤箱
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **低**：`cooking_oven_enum_type_warming_level_low`
    - **中**：`cooking_oven_enum_type_warming_level_medium`
    - **高**：`cooking_oven_enum_type_warming_level_high`
</details>
- **温度**（Temperature）:
  - **描述**：定义洗涤程序的温度。
  - **可用性**：洗衣机、洗烘一体机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **冷水**：`laundry_care_washer_enum_type_temperature_cold`
    - **20ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_20`
    - **30ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_30`
    - **40ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_40`
    - **50ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_50`
    - **60ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_60`
    - **70ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_70`
    - **80ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_80`
    - **90ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_90`
    - **冷水**：`laundry_care_washer_enum_type_temperature_ul_cold`
    - **温水**：`laundry_care_washer_enum_type_temperature_ul_warm`
    - **热水**：`laundry_care_washer_enum_type_temperature_ul_hot`
    - **特热水**：`laundry_care_washer_enum_type_temperature_ul_extra_hot`

    </details>
- **脱水转速**（Spin speed）:
  - **描述**：定义洗衣机程序的脱水转速。
  - **可用性**：洗衣机、洗烘一体机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **关闭**：`laundry_care_washer_enum_type_spin_speed_off`
    - **400 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_400`
    - **600 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_600`
    - **700 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_700`
    - **800 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_800`
    - **900 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_900`
    - **1000 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_1000`
    - **1200 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_1200`
    - **1400 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_1400`
    - **1600 rpm**：`laundry_care_washer_enum_type_spin_speed_r_p_m_1600`
    - **关闭**：`laundry_care_washer_enum_type_spin_speed_ul_off`
    - **低速**：`laundry_care_washer_enum_type_spin_speed_ul_low`
    - **中速**：`laundry_care_washer_enum_type_spin_speed_ul_medium`
    - **高速**：`laundry_care_washer_enum_type_spin_speed_ul_high`

    </details>
- **Vario perfect**:
  - **描述**：定义程序是节能（Eco Perfect）还是省时（Speed Perfect）。
  - **可用性**：洗衣机
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **关闭**：`laundry_care_common_enum_type_vario_perfect_off`
    - **Eco perfect**：`laundry_care_common_enum_type_vario_perfect_eco_perfect`
    - **Speed perfect**：`laundry_care_common_enum_type_vario_perfect_speed_perfect`

    </details>

{% enddetails %}

### 传感器（Sensor）

{% details "传感器列表" %}

- **结束时间**（Finish time）:
  - **描述**：表示程序将结束的时间。
  - **可用性**：咖啡机、抽油烟机、烤箱、洗碗机、烘干机、洗衣机、洗烘一体机

{% note %}
仅当程序正在运行时，此传感器才可用
{% endnote %}

- **程序运行时间**（Program running time）:
  - **描述**：表示当前程序已运行多长时间（以分钟为单位），由家电设备报告。程序暂停期间的时间不计入。家电设备大约每分钟报告一次运行时间。
  - **可用性**：抽油烟机、烤箱

{% note %}
仅当程序正在运行或暂停时，此传感器才可用。
{% endnote %}

- **程序进度**（Program progress）:
  - **描述**：表示程序的进度。
  - **可用性**：咖啡机、抽油烟机、烤箱、保温抽屉、洗碗机、烘干机、洗衣机、洗烘一体机

{% note %}
仅当程序正在运行时，此传感器才可用
{% endnote %}

- **运行状态**（Operation state）:
  - **描述**：表示设备当前的运行状态。
  - **可用性**：所有带程序的家电设备
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **未激活**：`inactive`
    - **就绪**：`ready`
    - **延迟启动**：`delayedstart`
    - **运行中**：`run`
    - **暂停**：`pause`
    - **需要操作**：`actionrequired`
    - **已完成**：`finished`
    - **错误**：`error`
    - **正在中止**：`aborting`

    </details>
- **门状态**（Door state）:
  - **描述**：表示门当前的状态。
  - **可用性**：烤箱、洗碗机、烘干机、洗衣机、洗烘一体机、冷冻柜、冷藏冷冻柜、冰箱、酒柜
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **已关闭**：`closed`
    - **已上锁**：`locked`
    - **打开**：`open`

    </details>
- **咖啡计数器**（Coffee counter）:
  - **描述**：表示已制作的咖啡数量。
  - **可用性**：咖啡机
- **粉状咖啡计数器**（Powder coffee counter）:
  - **描述**：表示已制作的粉状咖啡数量。
  - **可用性**：咖啡机
- **热水计数器**（Hot water counter）:
  - **描述**：表示已放出的热水量（毫升）。
  - **可用性**：咖啡机
- **热水杯数**（Hot water cups）:
  - **描述**：表示已放出的热水杯数。
  - **可用性**：咖啡机
- **热牛奶计数器**（Hot milk counter）:
  - **描述**：表示已放出的热牛奶杯数。
  - **可用性**：咖啡机
- **奶泡计数器**（Frothy milk counter）:
  - **描述**：表示已放出的奶泡杯数。
  - **可用性**：咖啡机
- **牛奶计数器**（Milk counter）:
  - **描述**：表示已放出的牛奶杯数。
  - **可用性**：咖啡机
- **咖啡牛奶计数器**（Coffee and milk counter）:
  - **描述**：表示已放出的咖啡牛奶杯数。
  - **可用性**：咖啡机
- **Ristretto Espresso 计数器**（Ristretto Espresso counter）:
  - **描述**：表示已放出的 Ristretto Espresso 杯数。
  - **可用性**：咖啡机
- **电池电量**（Battery level）:
  - **描述**：表示电池的电量。
  - **可用性**：清洁机器人
- **摄像头状态**（Camera state）:
  - **描述**：表示摄像头的状态。
  - **可用性**：清洁机器人
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **已禁用**：`disabled`
    - **休眠中**：`sleeping`
    - **就绪**：`ready`
    - **本地串流**：`streaminglocal`
    - **云端串流**：`streamingcloud`
    - **本地和云端串流**：`streaminglocalancloud`
    - **错误**：`error`

    </details>
- **上次选择的地图**（Last selected map）:
  - **描述**：表示清洁机器人上次选择的地图。
  - **可用性**：清洁机器人
  - <details>
    <summary><b>选项：</b>（点击查看）</summary>

    - **临时地图**：`tempmap`
    - **地图 1**：`map1`
    - **地图 2**：`map2`
    - **地图 3**：`map3`

    </details>
- **当前腔体温度**（Current cavity temperature）:
  - **描述**：表示当前的腔体温度。
  - **可用性**：烤箱

{% important %}
不建议使用**当前腔体温度**传感器，因为该温度可能无法提供足够的精度。
{% endimportant %}

#### 事件传感器（Event sensors）

{% important %}
该集成会添加家电类型支持的所有事件传感器，但由于并非每台家电都支持所有事件传感器，它们[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
{% endimportant %}

{% details "事件传感器选项" %}
所有事件传感器都将具有以下可能的值：

- **已确认**：`confirmed`
- **存在**：`present`
- **关闭**：`off`

{% enddetails %}

- **程序已中止**（Program aborted）:
  - **描述**：每次程序成功取消时触发的事件。
  - **可用性**：烹饪料理机、清洁机器人、洗碗机
- **程序已完成**（Program finished）:
  - **描述**：每次程序运行成功完成时触发的事件。
  - **可用性**：烹饪料理机、灶具、抽油烟机、烤箱、清洁机器人、洗碗机、洗衣机、洗烘一体机
- **闹钟已到时**（Alarm clock elapsed）:
  - **描述**：闹钟到时后触发的事件。
  - **可用性**：灶具、烤箱
- **收藏短按**（Favorite short press）:
  - **描述**：用户短按**收藏**（Favorite）按钮时触发的事件。
  - **可用性**：灶具、抽油烟机
- **收藏长按**（Favorite long press）:
  - **描述**：用户长按**收藏**（Favorite）按钮时触发的事件。
  - **可用性**：灶具、抽油烟机
- **预热完成**（Pre-heat finished）:
  - **描述**：当**快速预热**程序选项处于激活状态且预热阶段完成时触发的事件。
  - **可用性**：灶具、烤箱
- **常规预热完成**（Regular pre-heat finished）:
  - **描述**：当预热阶段完成时触发的事件（且**快速预热**选项未激活也不受支持）。
  - **可用性**：烤箱
- **烘干过程完成**（Drying process finished）:
  - **描述**：烘干过程完成时触发的事件。
  - **可用性**：烘干机
- **机身保养和滤网清洁提醒**（Machine care and filter cleaning reminder）:
  - **描述**：当家电需要运行机身清洁程序并清洁滤网和喷淋臂时触发的事件。
  - **可用性**：洗碗机
- **机身保养和低维护滤网清洁提醒**（Machine care and low maintenance filter cleaning reminder）:
  - **描述**：当建议运行机身清洁程序且清洁滤网和喷淋臂为可选操作时触发的事件。
  - **可用性**：洗碗机
- **机身保养**（Machine care）:
  - **描述**：当需要运行机身清洁程序时触发的事件。
  - **可用性**：洗碗机
- **程序受阻 - 缺盐**（Program blocked - salt lack）:
  - **描述**：当家电因盐供应不足而报告程序受阻时触发的事件。
  - **可用性**：洗碗机
- **缺盐**（Salt lack）:
  - **描述**：当盐已用尽时触发的事件。
  - **可用性**：洗碗机
- **盐即将用尽**（Salt nearly empty）:
  - **描述**：当盐即将用尽时触发的事件。
  - **可用性**：洗碗机
- **缺漂洗剂**（Rinse aid lack）:
  - **描述**：当漂洗剂已用尽时触发的事件。
  - **可用性**：洗碗机
- **漂洗剂即将用尽**（Rinse aid nearly empty）:
  - **描述**：当漂洗剂即将用尽时触发的事件。
  - **可用性**：洗碗机
- **智能滤网清洁提醒**（Smart filter cleaning reminder）:
  - **描述**：当滤网系统可能被堵塞、建议清洁滤网时触发的事件。
  - **可用性**：洗碗机
- **豆仓已空**（Bean container empty）:
  - **描述**：当咖啡豆容器已空时触发的事件。
  - **可用性**：咖啡机
- **水箱已空**（Water tank empty）:
  - **描述**：当水箱已空时触发的事件。
  - **可用性**：咖啡机
- **接水盘已满**（Drip tray full）:
  - **描述**：当接水盘已满时触发的事件。
  - **可用性**：咖啡机
- **保持奶罐低温**（Keep milk tank cool）:
  - **描述**：当用户应取出牛奶容器并放置于阴凉处以保持牛奶新鲜时触发的事件。
  - **可用性**：咖啡机
- **20 杯后需除垢**（Descaling in 20 cups）:
  - **描述**：当距离需要除垢还剩 20 杯时触发的事件。
  - **可用性**：咖啡机
- **15 杯后需除垢**（Descaling in 15 cups）:
  - **描述**：当距离需要除垢还剩 15 杯时触发的事件。
  - **可用性**：咖啡机
- **10 杯后需除垢**（Descaling in 10 cups）:
  - **描述**：当距离需要除垢还剩 10 杯时触发的事件。
  - **可用性**：咖啡机
- **5 杯后需除垢**（Descaling in 5 cups）:
  - **描述**：当距离需要除垢还剩 5 杯时触发的事件。
  - **可用性**：咖啡机
- **设备需要除垢**（Device should be descaled）:
  - **描述**：当设备需要除垢时触发的事件。
  - **可用性**：咖啡机
- **设备除垢已逾期**（Device descaling overdue）:
  - **描述**：当设备除垢已逾期时触发的事件。
  - **可用性**：咖啡机
- **设备除垢受阻**（Device descaling blockage）:
  - **描述**：当设备除垢被阻塞时触发的事件。
  - **可用性**：咖啡机
- **设备需要清洁**（Device should be cleaned）:
  - **描述**：当设备需要清洁时触发的事件。
  - **可用性**：咖啡机
- **设备清洁已逾期**（Device cleaning overdue）:
  - **描述**：当设备清洁已逾期时触发的事件。
  - **可用性**：咖啡机
- **20 杯后需 Calc'N'Clean**（Calc'N'Clean in 20 cups）:
  - **描述**：当距离需要 Calc'N'Clean 还剩 20 杯时触发的事件。
  - **可用性**：咖啡机
- **15 杯后需 Calc'N'Clean**（Calc'N'Clean in 15 cups）:
  - **描述**：当距离需要 Calc'N'Clean 还剩 15 杯时触发的事件。
  - **可用性**：咖啡机
- **10 杯后需 Calc'N'Clean**（Calc'N'Clean in 10 cups）:
  - **描述**：当距离需要 Calc'N'Clean 还剩 10 杯时触发的事件。
  - **可用性**：咖啡机
- **5 杯后需 Calc'N'Clean**（Calc'N'Clean in 5 cups）:
  - **描述**：当距离需要 Calc'N'Clean 还剩 5 杯时触发的事件。
  - **可用性**：咖啡机
- **设备需要 Calc'N'Clean**（Device should be Calc'N'Cleaned）:
  - **描述**：当设备需要 Calc'N'Clean 时触发的事件。
  - **可用性**：咖啡机
- **设备 Calc'N'Clean 已逾期**（Device Calc'N'Clean overdue）:
  - **描述**：当设备 Calc'N'Clean 已逾期时触发的事件。
  - **可用性**：咖啡机
- **设备 Calc'N'Clean 受阻**（Device Calc'N'Clean blockage）:
  - **描述**：当设备 Calc'N'Clean 被阻塞时触发的事件。
  - **可用性**：咖啡机
- **冷冻柜门报警**（Freezer door alarm）:
  - **描述**：当冷冻柜门长时间未关时触发的事件。
  - **可用性**：冷冻柜、冷藏冷冻柜
- **冰箱门报警**（Refrigerator door alarm）:
  - **描述**：当冰箱门长时间未关时触发的事件。
  - **可用性**：冷藏冷冻柜、冰箱
- **冷冻柜温度报警**（Freezer temperature alarm）:
  - **描述**：当冷冻柜温度过高时触发的事件。
  - **可用性**：冷冻柜、冷藏冷冻柜
- **清空集尘盒并清洁滤网**（Empty dust box and clean filter）:
  - **描述**：当用户需要清空集尘盒并清洁滤网时触发的事件。
  - **可用性**：清洁机器人
- **清洁机器人被卡住**（Cleaning robot is stuck）:
  - **描述**：当清洁机器人被卡住且无法继续清扫时触发的事件。
  - **可用性**：清洁机器人
- **未找到充电座**（Docking station not found）:
  - **描述**：当清洁机器人无法找到充电座时触发的事件。
  - **可用性**：清洁机器人
- **i-Dos 1 液量不足**（Poor i-Dos 1 fill level）:
  - **描述**：当 i-Dos 内容物 1 不足时触发的事件。
  - **可用性**：洗衣机
- **i-Dos 2 液量不足**（Poor i-Dos 2 fill level）:
  - **描述**：当 i-Dos 内容物 2 不足时触发的事件。
  - **可用性**：洗衣机
- **油脂滤网即将达到最大饱和度**（Grease filter max saturation nearly reached）:
  - **描述**：当油脂滤网即将需要清洁时触发的事件
  - **可用性**：抽油烟机
- **油脂滤网已达到最大饱和度**（Grease filter max saturation reached）:
  - **描述**：当油脂滤网已饱和时触发的事件
  - **可用性**：抽油烟机

{% enddetails %}

### 开关（Switch）
{% details "开关实体列表" %}

- **电源（Power）**：
  - **描述**：打开和关闭设备，或将设备设置为待机模式。
  - **可用性**：所有电器

{% note %}
某些设备只有 `on` 状态，电器不支持关闭操作，更多信息请查看 [Home Connect API 文档中的电源状态可用性](https://api-docs.home-connect.com/settings/#power-state)。
{% endnote %}

- **童锁（Child lock）**：
  - **描述**：表示童锁的状态。
  - **可用性**：咖啡机、灶具、烤箱、保温抽屉、洗碗机、烘干机、洗衣机、洗烘一体机、冷冻柜、冷藏冷冻柜、冰箱、酒柜
- **杯保温器（Cup warmer）**：
  - **描述**：启用/禁用杯保温器。
  - **可用性**：咖啡机
- **冷冻柜速冷模式（Freezer super mode）**：
  - **描述**：将冷冻室冷却至最低温度，直到被禁用或超时。
  - **可用性**：冷冻柜、冷藏冷冻柜
- **冰箱速冷模式（Refrigerator super mode）**：
  - **描述**：将冷藏室冷却至最低温度，直到被禁用或超时。
  - **可用性**：冷藏冷冻柜、冰箱
- **节能模式（Eco mode）**：
  - **描述**：启用/禁用环保节能模式。
  - **可用性**：冷冻柜、冷藏冷冻柜、冰箱
- **安息日模式（Sabbath mode）**：
  - **描述**：启用/禁用安息日模式，该模式会禁用多种功能（例如照明、声音提示），以确保信奉犹太教的人可以在安息日使用电器。
  - **可用性**：烤箱、冷冻柜、冷藏冷冻柜、冰箱、酒柜
- **度假模式（Vacation mode）**：
  - **描述**：启用/禁用度假模式，该模式通过将冷藏室温度切换为 +14ºC 来降低电器的能耗。冷冻室的温度则按照设置保持不变。
  - **可用性**：冷藏冷冻柜、冰箱
- **保鲜模式（Fresh mode）**：
  - **描述**：启用/禁用保鲜模式，该模式会自动将冷藏室温度降低至 2ºC。冷冻室保持不变。
  - **可用性**：冷藏冷冻柜、冰箱
- **分配器启用（Dispenser enabled）**：
  - **描述**：启用/禁用冰水分配器。
  - **可用性**：冷藏冷冻柜、冰箱
- **冷冻柜门辅助（Freezer door assistant）**：
  - **描述**：启用/禁用冷冻室的自动开门功能
  - **可用性**：冷冻柜、冷藏冷冻柜
- **冰箱门辅助（Fridge door assistant）**：
  - **描述**：启用/禁用冷藏室/冷冻室的自动开门功能
  - **可用性**：冷藏冷冻柜、冰箱

{% enddetails %}

{% include integrations/actions.md %}

## 自动化示例

通过这些自动化示例开始使用

### 当电器结束程序时发送通知

{% details "YAML 配置示例" %}

```yaml
alias: "Notify when program ends"
triggers:
  - trigger: state
    entity_id:
      - sensor.appliance_operation_state
    to: finished
actions:
  - action: notify.notify
    data:
      message: "The appliance has finished the program."
```
{% enddetails %}

### 在电价便宜时启动程序

由于夜间电价通常较低，此自动化会在夜间启动程序时激活静音模式。

{% details "YAML 配置示例" %}

```yaml
alias: "Start program when electricity is cheap"
triggers:
  - trigger: state
    entity_id: sensor.electricity_price
    to: "0.10"
conditions:
  - condition: state
    entity_id: sensor.diswasher_door
    state: closed
actions:
  - if:
      - condition: time
        after: '22:00:00'
        before: '06:00:00'
    then:
      - action: home_connect.set_program_and_options
        data:
          device_id: "your_device_id"
          affects_to: "active_program"
          program: "dishcare_dishwasher_program_eco_50"
          dishcare_dishwasher_option_silence_on_demand: true
    else:
      - action: home_connect.set_program_and_options
        data:
          device_id: "your_device_id"
          affects_to: "active_program"
          program: "dishcare_dishwasher_program_eco_50"
```
{% enddetails %}

## 数据更新

此集成使用来自 Home Connect API 的服务器推送事件（server-sent events）来接收电器的实时更新。
当配置条目被加载时，或在流式传输出错后（例如断开连接后），集成将为所有电器请求所有数据（例如电器信息、可用命令、程序、设置和状态）。
如果账户中添加了新电器，集成将为新电器请求数据并自动公开相关实体。

## 已知限制

- Home Connect API 与 Home Connect 应用并不完全一致。应用中可用的某些程序、选项或设置可能无法通过 API 访问或使用。
- 此集成仅支持一个集成条目，因为 Home Connect API 不允许对账户进行唯一标识。

## 故障排除

### 我无法配置 Home Connect 集成

#### 症状：我尝试配置 Home Connect 集成，但失败了，并显示消息 `Error while obtaining access token.`

##### 描述

当应用程序凭据未正确配置时，可能会出现此问题。

##### 解决方案

要解决上述问题，请按照以下步骤操作：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}。
2. 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**应用程序凭据**。

    ![设备和服务溢出菜单](/home-assistant/images/integrations/application_credentials/devices-and-services-menu.png)

    ![应用程序凭据列表](/home-assistant/images/integrations/application_credentials/application-credentials.png)
3. 从您为 Home Connect 集成创建的应用程序凭据中选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**删除**。
4. 在 {% my integrations title="**设置** > **设备与服务**" %} 下重新添加 Home Connect 集成

### “当前程序”和“已选程序”实体缺少选项

#### 症状：“虽然我有选项，但应用中可用的某些程序不在‘当前程序’和‘已选程序’实体的选项列表中，或者这些实体没有显示”

在应用、物理设备或设备的诊断文件中可以选择的某些程序，在“当前程序”和“已选程序”实体中缺失。

##### 描述

如果您在应用或物理设备中看到集成中缺失的程序，请首先检查它们是否存在于[诊断文件](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)中。如果它们在诊断文件中，说明 API 可以将它们发送给集成，但集成无法识别它们。

##### 解决方案

需要将程序键添加到集成中。为此，您可以在 [aiohomeconnect](https://github.com/MartinHjelmare/aiohomeconnect) 上针对缺失的程序键提交一个 issue。

#### 症状：“集成未提供‘当前程序’和‘已选程序’实体”

集成未提供“当前程序”和“已选程序”实体，并且下载的设备诊断文件中未列出任何程序。

##### 描述

Home Connect API 未向集成发送任何程序。

##### 解决方案

此问题没有解决方案。唯一能做的是通过以下渠道向 Home Connect 报告该问题：

- [Home Connect 服务与联系](https://www.home-connect.com/us/en/support/contact-and-service)
- [Home Connect 开发者帮助与支持](https://developer.home-connect.com/support/contact)

### 设备的实体不可用

#### 症状：“与某电器相关的实体曾经可用，但现在不再可用”

重新加载 Home Connect 集成后，与某电器相关的实体曾经可用，但现在不再可用。
此外，在从设备条目下载诊断数据时，会获得以下数据：

```json
{
  "data": {
    "connected": false,
    "status": {},
    "programs": null
  }
}
```

##### 描述

实体不可用可能有多种原因：

- 电器已关闭。当电器关闭时，它会断开连接，API 无法检索有关该电器的信息。
- 电器遇到网络问题。
- Home Connect API 出现问题。

##### 解决方案

要尝试解决上述问题，请按照以下步骤操作：

1. 打开电器并重新加载 Home Connect 集成。
2. 如果电器已打开但问题仍然存在，请检查电器的网络连接，并对电器执行软重置。
3. 如果问题仍然存在，请在 Home Connect 应用中检查电器与 Home Connect API 的连接。
   1. 打开 Home Connect 应用。
   2. 前往遇到问题的电器。
   3. 在屏幕底部，打开设置菜单。
   4. 前往**网络**部分。
   5. 检查电器是否已连接到云端：
      - 如果电器与云端之间的连线是红色的，并带有红色警告图标 {% icon "mdi:alert-outline" %}，则电器未连接到 Home Connect API。
      - 如果电器与云端之间的连线是绿色的，则电器已连接到云端。
4. 如果一切正常但问题仍然存在，请联系 Home Connect 支持。
   - [Home Connect 服务与联系](https://www.home-connect.com/us/en/support/contact-and-service)
   - [Home Connect 开发者帮助与支持](https://developer.home-connect.com/support/contact)

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

删除集成后，前往 [Home Connect 开发者门户中的您的应用程序](https://developer.home-connect.com/applications)，找到您用于 Home Assistant 的应用程序，点击详情，然后点击“Delete Application”。
