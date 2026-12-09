---
description: 如何在 Home Assistant 中设置 VeSync 设备的说明。
ha_release: 0.66
ha_domain: vesync
---

**VeSync** {% term integration %} 集成可让您控制已添加到 VeSync 应用中的 Etekcity、Levoit 和 Cosori 设备。
包括智能灯泡、墙壁开关、插座、空气净化器、风扇、加湿器和空气炸锅。

在此 {% term integration %} 集成发现设备之前，必须先将设备添加到 VeSync 应用中。

支持以下平台：

- **binary sensor**
- **button**
- **fan**
- **humidifier**
- **light**
- **number**
- **select**
- **sensor**
- **switch**
- **update**

## 支持的设备

以下设备已知可被该集成支持。
许多产品以多个地区型号销售。
括号中的型号标识每个产品的特定地区版本。

### 灯泡

- Etekcity Soft White Dimmable Bulb (ESL100)
- Etekcity Cool-to-Warm White Bulb (ESL100CW)
- Etekcity Multicolor Bulb (ESL100MC)
- Valceno WiFi Bulb (XYD0001)

### 墙壁开关

- Etekcity Light Switch (ESWL01)
- Etekcity 3-Way Light Switch (ESWL03)
- Etekcity Dimmer Switch (ESWD16)

### 插座

- Etekcity 7A WiFi Outlet (ESW01-USA, 圆形)
- Etekcity 10A WiFi Outlet (ESW01-EU, ESW03-USA, ESW03-EU, ESW10-USA, ESW10-EU)
- Etekcity 15A WiFi Outlet (ESW15-USA, 长方形)
- Etekcity Outdoor Plug (ESO15-TB)
- 其他使用 VeSync 应用的智能插头 (BSDOG01, BSDOG02, FY-PLUG, HWPLUG16, HWPLUG16A, JXUK13APLUG, WHOGPLUG, WM-PLUG, WYLDR16A1081, WYSMTOD16A, WYZYOGMINIPLUG)

### 空气净化器

- Levoit Core 200S (LAP-C201S, LAP-C202S)
- Levoit Core 300S (LAP-C301S, LAP-C302S)
- Levoit Core 400S (LAP-C401S)
- Levoit Core 600S (LAP-C601S)
- Levoit Vital 100S (LAP-V102S)
- Levoit Vital 200S (LAP-V201S)
- Levoit EverestAir (LAP-EL551S)
- Levoit Sprout Air (LAP-B851S)
- Levoit LV-PUR131S
- Levoit LV-RH131S

### 风扇

- Levoit Classic 42-Inch Tower Fan (LTF-F422S)
- Levoit Pedestal Fan (LPF-R432S)

### 加湿器

- Levoit Classic 200S
- Levoit Classic 300S (LUH-A601S)
- Levoit Dual 200S (LUH-D301S)
- Levoit LV600S (LUH-A602S, LUH-A603S)
- Levoit OasisMist 4.5L (LUH-O451S)
- Levoit OasisMist 1000S (LUH-M101S)
- Levoit Superior 6000S (LEH-S601S, LEH-S602S)
- Levoit Sprout Humidifier (LEH-B381S)

### 空气炸锅

- Cosori Smart 3.7 and 5.8 Qt. Air Fryer (CS137-AF, CS158-AF)
- Cosori TurboBlaze 6 Qt. Air Fryer (CAF-DC601S)
- Cosori Dual Blaze 6.8 Qt. Air Fryer (CAF-P583S)
- Cosori Twinfry Dual Air Fryer (CAF-TF101S, CAF-TF102S)
- Cosori Turbo Tower Pro Smart Air Fryer (CAF-DC111S)

## 不支持的设备

以下设备不受该集成支持：

- Levoit Aura Thermostat (LTM-A401S)
- 未在[支持的设备](#supported-devices)下列出的 VeSync 设备，例如体重秤和其他健康产品

## 前提条件

在使用此 {% term integration %} 集成之前，所有设备必须已在 VeSync 应用中注册。
注册完成后，请按照下方配置部分所述的步骤继续操作。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: "您的 VeSync 账户的电子邮箱地址。"
Password:
  description: "您的 VeSync 账户的密码。"
{% endconfiguration_basic %}

## 支持的功能

**VeSync** 集成提供以下实体。
您获得哪些实体取决于设备类型以及您的型号向 VeSync 云报告的功能。
每个设备的主实体（例如风扇、加湿器、灯或插座开关）使用设备的名称。

### 空气炸锅

每台空气炸锅都会作为一个设备添加，并带有以下实体。
对于具有两个炸篮的空气炸锅，按钮和传感器实体会为每个炸篮各创建一次，其名称以 **Basket 1** 或 **Basket 2** 开头。

#### 二进制传感器

- **Sync baskets**
  - **描述**：显示两个炸篮是否使用相同的设置。
  - **适用于**：具有两个炸篮的空气炸锅。

#### 按钮

- **Stop cooking**
  - **描述**：停止烹饪或预热。
  - **适用于**：所有空气炸锅。
- **Pause cooking** 和 **Resume cooking**
  - **描述**：暂停烹饪，或以剩余时间恢复已暂停的烹饪。
  - **适用于**：Smart 3.7 and 5.8 Qt. Air Fryer 和 Turbo Tower Pro Smart Air Fryer。

#### 传感器

- **Cooking status**
  - **描述**：空气炸锅的当前状态。
  - **值**：Appointing, Cooking, Cooking finished, Cooking stopped, Drawer pulled out, Hold, Preheating, Preheating finished, Preheating stopped, Ready, Standby
- **Current temperature**
  - **Description**: The current temperature inside the air fryer. The value is unknown when the air fryer is off.
  - **Remarks**: The Dual Blaze TwinFry 10-liter air fryer does not report its current temperature. Its **Current temperature** sensors remain unknown, even while cooking. Use **Cooking set temperature** to see the target temperature.
- **Cooking set temperature**
  - **描述**：目标烹饪温度。
- **Cooking set time**
  - **描述**：为当前程序设置的烹饪时间。
- **Cooking end**
  - **描述**：当前程序完成的时间，包括预热。当烹饪暂停或停止时，该值未知。
- **Preheating set time**
  - **描述**：为当前程序设置的预热时间。
  - **适用于**：Smart 3.7 and 5.8 Qt. Air Fryer 和 TurboBlaze 6 Qt. Air Fryer。

### 空气净化器

每台空气净化器都会作为一个设备添加，并带有以下实体。

#### 风扇

- **Fan**
  - **描述**：打开或关闭空气净化器，并设置风扇速度和预设模式。当您设置速度时，空气净化器会切换到手动模式。
  - **预设模式**：取决于型号，包括 Auto、Pet、Sleep 和 Turbo。
  - **备注**：如果设备报告以下属性，风扇实体也会具有这些属性：`mode`、`active_time`、`display_status`、`child_lock` 和 `night_light`。

#### 按钮

- **Reset filter**
  - **描述**：将滤网寿命重置为 100%。更换滤网后请按下它。
  - **适用于**：Core 200S。

#### 选择器

- **Auto mode preference**
  - **描述**：设置空气净化器在自动模式下的行为方式。
  - **选项**：Default、Efficient、Quiet
  - **适用于**：Core 系列、Vital 系列、EverestAir 和 Sprout Air。
- **Night light level**
  - **描述**：设置夜灯的亮度。
  - **选项**：Off、Dim、On
  - **适用于**：Core 200S 和 Sprout Air。

#### 传感器

- **Filter lifetime**
  - **描述**：剩余滤网寿命，以百分比表示。
  - **适用于**：报告此值的空气净化器。
- **Air quality**
  - **描述**：当前空气质量等级。
  - **值**：Excellent、Good、Moderate、Poor
  - **适用于**：带有空气质量传感器的空气净化器。
- **PM1**、**PM2.5** 和 **PM10**
  - **描述**：当前颗粒物浓度，单位为 µg/m³。
  - **适用于**：测量这些值的空气净化器。PM1 和 PM10 在 EverestAir 和 Sprout Air 等型号上可用。
- **Carbon dioxide**
  - **描述**：当前二氧化碳水平，单位为 ppm。
  - **适用于**：Sprout Air。
- **Volatile organic compounds**
  - **描述**：当前挥发性有机化合物水平。
  - **适用于**：Sprout Air。

#### 开关

- **Display**
  - **描述**：打开或关闭显示屏。
  - **适用于**：报告其显示屏状态的空气净化器。
- **Child lock**
  - **描述**：锁定或解锁设备上的按钮。
  - **适用于**：报告其童锁状态的空气净化器。
- **Light detection**
  - **描述**：开启后，空气净化器会对房间内的光线水平做出响应。
  - **适用于**：Vital 200S 和 EverestAir。

### 风扇

每台风扇都会作为一个设备添加，并带有以下实体。

#### 风扇

- **Fan**
  - **描述**：打开或关闭风扇，并设置风扇速度、预设模式和摆动。当您设置速度时，风扇会切换到普通模式。
  - **预设模式**：取决于型号，包括 Auto、Eco、Normal、Sleep 和 Turbo。
  - **备注**：在 Pedestal Fan 上，开启或关闭摆动会同时控制水平和垂直摆动。

#### 传感器

- **Temperature**
  - **描述**：当前室温。
  - **适用于**：Pedestal Fan。

#### 开关

- **Display**
  - **描述**：打开或关闭显示屏。
  - **适用于**：报告其显示屏状态的风扇。
- **Child lock**
  - **描述**：锁定或解锁设备上的按钮。
  - **适用于**：报告其童锁状态的风扇。
- **Mute**
  - **描述**：使设备发出的声音静音。
  - **适用于**：Classic 42-Inch Tower Fan。

### 加湿器

每台加湿器都会作为一个设备添加，并带有以下实体。

#### 加湿器

- **Humidifier**
  - **描述**：打开或关闭加湿器，并设置目标湿度和模式。当您选择睡眠模式时，显示屏也会关闭。
  - **模式**：取决于型号，包括 Auto、Humidity、Normal 和 Sleep。

#### 二进制传感器

- **Low water**
  - **描述**：显示水箱是否需要加水。
- **Water tank lifted**
  - **描述**：显示水箱是否已从底座上取下。
  - **适用于**：报告此值的加湿器。

#### 灯

- **Night light**
  - **描述**：打开或关闭彩色夜灯，并设置其亮度和颜色。在雾化输出关闭时，您也可以控制夜灯。
  - **适用于**：OasisMist 4.5L (LUH-O451S-WEU)。

#### 数字输入

- **Mist level**
  - **描述**：设置雾化级别。范围取决于型号。
  - **备注**：设备仅在手动模式下使用此值。
- **Warm mist level**
  - **描述**：设置暖雾级别。将其设置为 0 可关闭暖雾。
  - **适用于**：LV600S 和 OasisMist 4.5L。

#### 选择器

- **Night light level**
  - **描述**：设置夜灯的亮度。
  - **选项**：Off、Dim、Bright
  - **适用于**：Classic 300S、OasisMist 1000S (LUH-M101S-WEUR) 和 Sprout Humidifier。

#### 传感器

- **Humidity**
  - **描述**：当前湿度，以百分比表示。
- **Temperature**
  - **描述**：当前室温。
  - **适用于**：测量此值的加湿器，例如 Superior 6000S。
- **Filter lifetime**
  - **描述**：剩余滤网寿命，以百分比表示。
  - **适用于**：报告此值的加湿器。
- **HEPA filter lifetime**
  - **描述**：剩余 HEPA 滤网寿命，以百分比表示。
  - **适用于**：带有 HEPA 滤网且报告此值的加湿器。

#### 开关

- **Display**
  - **描述**：打开或关闭显示屏。
  - **适用于**：报告其显示屏状态的加湿器。
- **Child lock**
  - **描述**：锁定或解锁设备上的按钮。
  - **适用于**：报告其童锁状态的加湿器。
- **Auto Off**
  - **描述**：开启后，加湿器在达到目标湿度时会停止，并在湿度低于目标时重新启动。
  - **适用于**：报告此设置的加湿器。
- **Enable drying mode while power is off**
  - **描述**：开启后，加湿器在您关闭它后会运行干燥模式，以干燥设备内部。
  - **适用于**：Superior 6000S 和 Sprout Humidifier。

### 灯和墙壁开关

- **Light**
  - **描述**：打开或关闭灯并设置亮度。在 Cool-to-Warm White Bulb 和 Valceno WiFi Bulb 上，您还可以设置色温。
  - **适用于**：所有灯泡和 Dimmer Switch。
- **Switch**
  - **描述**：打开或关闭所连接的灯。
  - **适用于**：Light Switch 和 3-Way Light Switch。

### 插座

每个插座都会作为一个设备添加，并带有以下实体。

#### 选择器

- **Night light level**
  - **描述**：设置夜灯模式。
  - **选项**：Off、On、Auto
  - **适用于**：15A WiFi Outlet。

#### 传感器

功率和能耗传感器会为所有插座创建。
它们仅在具有能耗监测功能的插座上显示数值。
您可以在[能源仪表盘](/home-assistant/docs/energy/)中使用这些能耗传感器。

- **Current power**
  - **描述**：当前功率，单位为 W。
- **Current voltage**
  - **描述**：当前电压，单位为 V。
- **Energy use today**
  - **描述**：今日能耗，单位为 kWh。
- **Energy use weekly**
  - **描述**：本周能耗，单位为 kWh，从周一开始计算。
- **Energy use monthly**
  - **描述**：本月能耗，单位为 kWh，从每月第一天开始计算。
- **Energy use yearly**
  - **描述**：今年能耗，单位为 kWh，从 1 月 1 日开始计算。

#### 开关

- **Switch**
  - **描述**：打开或关闭插座。

### 固件更新

- **Firmware**
  - **描述**：显示已安装的固件版本以及是否有更新版本可用。要安装更新，请使用 VeSync 应用。
  - **适用于**：所有设备。

{% include integrations/actions.md %}

## 数据更新

该集成每 60 秒{% term polling "polling 轮询" %}一次 VeSync 云。
插座的每周、每月和每年能耗数据每 6 小时获取一次，固件信息每 24 小时检查一次。

## 已知限制

- 不支持双因素身份验证。在设置该集成之前，请为您的 VeSync 账户关闭此功能。
- Multicolor Bulb (ESL100MC) 仅支持亮度，Valceno WiFi Bulb (XYD0001) 仅支持亮度和色温。两者均不支持颜色控制。
- 10A WiFi Outlet (ESW10) 没有能耗监测功能。
- WYLDR Smart Plug (WYLDR16A1081) 没有能耗历史记录，因此其每周、每月和每年能耗传感器不会显示数值。
- OasisMist 4.5L 的夜灯亮度无法调低至 40% 以下。

## 移除集成

此集成遵循标准的集成移除流程。无需执行额外步骤。

{% include integrations/remove_device_service.md %}
