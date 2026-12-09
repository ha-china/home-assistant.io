---
description: 将 Viessmann 供暖、通风和能源设备与 Home Assistant 集成的说明。
ha_release: 0.99
ha_domain: vicare
---

**Viessmann ViCare** {% term integration "integration 集成" %} 将 Home Assistant 连接到 [Viessmann](https://www.viessmann-climatesolutions.com) 云，即 ViCare 应用所使用的同一个云。它显示您的设备上报的数值，并让您可以从 Home Assistant 控制供暖、生活热水（<abbr title="domestic hot water">DHW</abbr>）和通风。

## 支持的设备

您在 ViCare 应用中能看到的设备都可以添加到 Home Assistant。该集成可识别以下设备系列：

- **燃气锅炉**：Vitodens、Vitocrossal 和 Vitopend
- **燃油锅炉**：Vitoladens、Vitorondens 和 Vitoradial
- **颗粒燃料锅炉**：Vitoligno
- **热泵**：Vitocal，包括 Vitocaldens 等混合系统
- **燃料电池供暖**：Vitovalor 和 Vitoblo
- **电力储存**：Vitocharge VX3
- **通风**：Vitoair 和 Vitovent 机组，以及 Vitopure 空气净化器
- **软水器**：Vitoset Aqua
- **ViCare Smart Climate**：散热器恒温器、房间传感器、地暖分配器和中继器

内置 Wi-Fi 的新设备直接连接到云。较旧的设备需要 Vitoconnect 网关。

## 前提条件

Home Assistant 需要在 Viessmann 开发者门户中拥有自己的 API 客户端：

1. 使用您的 ViCare 应用账户登录 [Viessmann 开发者门户](https://app.developer.viessmann-climatesolutions.com)。
2. 在仪表盘的 **Clients** 部分，选择 **Add** 并使用以下设置创建一个客户端：
   - **Name**：`HomeAssistant`
   - **Redirect URIs**：`https://my.home-assistant.io/redirect/oauth`
   - 如果表单提供 **Google reCAPTCHA**，请将其禁用。
3. 复制新客户端的 **Client ID**。

{% note %}
新客户端可能需要长达一小时才能生效。在此之前，Home Assistant 找不到任何设备。
{% endnote %}

当 Home Assistant 在设置过程中要求输入应用凭据时，请输入 **Client ID**。**Client Secret** 字段不会被使用，因此您可以输入任意值。

API 访问是免费的。Viessmann 目前不提供付费方案。

{% include integrations/config_flow.md %}

## 支持的功能

该集成为设备上报的数据点创建实体，因此实体因设备而异。单个物理设备通常具有多种类型的实体。

### 供暖

每个供暖回路都有一个 **Heating** 气候实体。如果设备测量室温，它显示室温，否则显示供水温度。

气候实体的 HVAC 模式映射到 Viessmann 的运行模式：

- `off`：`standby`，关闭供暖和生活热水。没有待机功能的设备则使用 `dhw`（仅热水）或 `forcedReduced`。
- `heat`：`forcedNormal`，持续以正常温度供暖。
- `auto`：设备支持的 `dhwAndHeatingCooling`、`dhwAndHeating`、`heatingCooling` 和 `heating` 中的第一个。这些模式遵循设备中编程的时间表，在降低温度和正常温度之间切换。
- `cool`：`cooling`，适用于可以制冷的热泵。

每个供暖回路还有一个 **Operating mode** 选择器，提供设备上报的所有运行模式，例如 **DHW only**、**DHW and heating** 或 **Standby**。气候实体将其中多个模式映射到同一个 HVAC 模式，但选择器会直接设置每一个模式。

`climate.set_temperature` 动作会更改当前活动程序的温度：遵循您的时间表的降低温度或正常温度，或者如果预设处于活动状态则为该预设的温度。预设 *eco* 和 *comfort* 是 Viessmann 的同名程序，并在 8 小时后结束。Eco 将目标温度降低 3 °C，comfort 则加热到您配置的温度。数字实体用于设置降低、正常和 comfort 程序的温度，以及供暖曲线的斜率和偏移。

假期程序显示为 **Holiday** 和 **Holiday at home** 二进制传感器，并带有其开始和结束日期的传感器。

### 热水

**Domestic hot water** 热水器实体显示热水温度并设置其目标温度。它无法打开或关闭热水。如果您的设备有 **DHW operating mode** 选择器，请使用它，或使用供暖回路的 **Operating mode** 选择器。

**Activate one-time charge** 按钮加热热水一次，也可以在时间表之外进行。根据设备的不同，它会加热到正常温度或 **DHW secondary temperature**。**Deactivate one-time charge** 按钮可停止加热。

如果您的设备有生活热水循环泵，您可以使用 [Get circulation schedule](/home-assistant/actions/vicare.get_circulation_schedule/) 动作读取其每周时间表，并使用 [Set circulation schedule](/home-assistant/actions/vicare.set_circulation_schedule/) 动作进行更改。

### 通风

通风机组显示为带有其风速和预设的风扇。它们的快速模式（quickmode），例如 **Intensive**、**Eco**、**Boost** 和 **Silent**，显示为开关。一次只能激活一个快速模式，因此在打开另一个之前请先关闭当前激活的模式。

### 传感器

传感器和二进制传感器涵盖温度、压力、能源和燃气消耗、压缩机和燃烧器状态等，具体取决于您的设备上报的内容。

ViCare 房间控制的各个房间显示为名为 **Room 0**、**Room 1** 等的独立设备，每个设备都有一个温度传感器和一个湿度传感器，以及一个 **Window** 和一个 **Condensation risk** 二进制传感器。Viessmann API 不提供房间名称，因此请根据需要重命名设备并将其分配到区域。

Vitoset Aqua 软水器具有以下传感器：

- **Salt supply**：盐可使用的天数
- **Water consumption**：总用水量（升）
- **Water consumption today**：今日用水量（升）
- **Water flow**：当前水流量（升/分钟）

上报其产生热量的热泵具有以下传感器：

- **Heat production**：当前热输出
- **Heating heat production today**：今日用于供暖的热量
- **DHW heat production today**：今日用于生活热水的热量

上报其内部泵的设备有一个 **Internal pump** 二进制传感器，显示泵是否正在运行。

上报其内部泵调节幅度的设备具有以下传感器：

- **Internal pump modulation**：内部泵的当前调节幅度（百分比）
- **Internal pump target modulation**：设备向内部泵请求的调节幅度（百分比）

并非每个设备都同时上报两者。有些燃气锅炉只上报目标值。

{% include integrations/actions.md %}

## Viessmann ViCare 自动化示例

将供暖接入 Home Assistant 后，您可以将其与其他设备结合使用，例如太阳能系统或气象站。以下是一些入门示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：利用太阳能盈余加热热水

当您向电网输送超过 2 kW 太阳能电力持续 10 分钟时，将热水目标温度提高到 60 °C。设备仅在其热水时间表的时间段内加热热水，因此请确保时间表覆盖日照时段。在此示例中，电网功率传感器以负值表示输出。请使用第二个自动化（例如在晚上）再次降低目标温度。

- **触发器**：数值状态越过阈值
  - **实体**：您的电网功率传感器
  - **低于**：`-2000`
  - **持续**：10 分钟
- **动作**：设置热水器目标温度
  - **目标**：您设备的 **Domestic hot water** 实体
  - **温度**：`60`

{% details "YAML example for heating the hot water with surplus solar power" %}

{% example %}
automation: |
  alias: "Hot water boost with solar surplus"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.grid_power
      below: -2000
      for: "00:10:00"
  actions:
    - action: water_heater.set_temperature
      target:
        entity_id: water_heater.vitocal_domestic_hot_water
      data:
        temperature: 60
{% endexample %}

{% enddetails %}

### 自动化：仅在夏季使用热水

一旦室外持续一天保持温暖，就停止供暖，并继续供应热水。

- **触发器**：数值状态越过阈值
  - **实体**：您设备的 **Outside temperature** 传感器
  - **高于**：`18`
  - **持续**：24 小时
- **动作**：选择选项
  - **目标**：您供暖回路的 **Operating mode** 选择器
  - **选项**：**DHW only**

{% details "YAML example for hot water only in summer" %}

{% example %}
automation: |
  alias: "Summer mode for the heating"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.vitocal_outside_temperature
      above: 18
      for: "24:00:00"
  actions:
    - action: select.select_option
      target:
        entity_id: select.vitocal_operating_mode
      data:
        option: dhw
{% endexample %}

{% enddetails %}

### 自动化：供暖离线时通知

当您的供暖在 Home Assistant 中不可用一小时时收到通知，例如因为网关失去连接。

- **触发器**：状态
  - **实体**：您设备的 **Heating** 气候实体
  - **到**：不可用
  - **持续**：1 小时
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a notification when the heating goes offline" %}

{% example %}
automation: |
  alias: "Heating offline"
  triggers:
    - trigger: state
      entity_id: climate.vitocal_heating
      to: unavailable
      for: "01:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The heating has been offline in Home Assistant for an hour."
{% endexample %}

{% enddetails %}

### 自动化：家中无人时暂停循环

此自动化在所有人离开时保存循环时间表，关闭泵，并在有人回来后恢复已保存的时间表。

- **触发器**：数值状态越过阈值
  - **实体**：Home
  - **低于**：`1`
- **动作**：Viessmann ViCare: Get circulation schedule
  - **目标**：Main water heater
  - **响应变量**：`saved`
- **动作**：Viessmann ViCare: Set circulation schedule
  - **目标**：Main water heater
  - **Monday** 至 **Sunday**：已选中，无时段
- **动作**：等待触发器
  - **触发器**：数值状态越过阈值
    - **实体**：Home
    - **高于**：`0`
- **动作**：Viessmann ViCare: Set circulation schedule
  - **目标**：Main water heater
  - **数据**（YAML 模式）：热水器已保存的时间表，如示例 YAML 所示

{% details "YAML example for pausing circulation while nobody is home" %}

{% example %}
automation: |
  alias: "Pause circulation while nobody is home"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: vicare.get_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      response_variable: saved
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        monday: []
        tuesday: []
        wednesday: []
        thursday: []
        friday: []
        saturday: []
        sunday: []
    - wait_for_trigger:
        - trigger: numeric_state
          entity_id: zone.home
          above: 0
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data: "{{ saved['water_heater.main_water_heater'] }}"
{% endexample %}

{% enddetails %}

### 自动化：周末关闭循环

此自动化在每周五晚上关闭周六和周日的循环泵。工作日的时间表保持不变。

- **触发器**：时间
  - **在时间**：`20:00:00`
  - **星期**：Friday
- **动作**：Viessmann ViCare: Set circulation schedule
  - **目标**：Main water heater
  - **Saturday** 和 **Sunday**：已选中，无时段

{% details "YAML example for turning off circulation on weekends" %}

{% example %}
automation: |
  alias: "Turn off circulation on weekends"
  triggers:
    - trigger: time
      at: "20:00:00"
      weekday: fri
  actions:
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        saturday: []
        sunday: []
{% endexample %}

{% enddetails %}

## 数据更新

该集成每 60 秒{% term polling "polling 轮询" %}一次 Viessmann 云。同一网关后面的设备共享一个请求。如果有多个网关，间隔会随网关数量增加，以使总量保持在 API 限制之内：两个网关时每 120 秒一次，三个网关时每 180 秒一次。

Viessmann 允许每个 API 客户端在 24 小时内进行 1,450 次 API 调用。轮询占用了其中大部分，而您从 Home Assistant 发送的每个命令也会计入。达到限制后，Viessmann 会阻止后续请求，直到 24 小时窗口结束，在此期间实体将变为不可用。ViCare 应用使用自己的客户端，不计入 Home Assistant 的限制。

{% important %}
请仅将您的 API 客户端用于一个 Home Assistant 安装。共享同一客户端 ID 的两个安装或其他工具也会共享其限制，并会触及该限制。
{% endimportant %}

## 已知限制

- 数值的时效性取决于最近一次轮询。在 ViCare 应用或设备上所做的更改会在下一次轮询时显示在 Home Assistant 中。
- 热水器实体仅设置目标温度。打开或关闭热水需通过运行模式选择器进行。
- Viessmann API 不提供 ViCare 房间控制的房间名称。

## Troubleshooting

{% details "Invalid redirection URI" %}

### Symptom: The browser shows "Invalid redirection URI"

在添加或重新认证集成时，您会在浏览器中看到此错误：

```text
{"error":"invalid_request", "error_description":"Invalid redirection URI."}
```

#### Description

Viessmann does not accept the redirect URI that Home Assistant sends for your **Client ID**. Either the redirect URI of your API client is not set, or the **Client ID** belongs to a client that does not allow it. The ViCare app's client, which older guides use, only allows `vicare://oauth-callback/everest`, which Home Assistant cannot use.

#### Resolution

1. If you used a **Client ID** from an older guide, create your own API client (see [prerequisites](#prerequisites)) and use its **Client ID**.
2. In the [Viessmann developer portal](https://app.developer.viessmann-climatesolutions.com), set the **Redirect URIs** of your API client to exactly `https://my.home-assistant.io/redirect/oauth` and save. It may take up to an hour to become active.
3. Add or re-authenticate the integration again.

{% enddetails %}

{% details "Client not registered" %}

### Symptom: The browser shows "Client not registered"

在添加集成时，您会在浏览器中看到此错误：

```text
{"error":"invalid_request", "error_description":"Client not registered."}
```

#### Description

The **Client ID** sent to Viessmann does not match a client in the developer portal. This usually happens after you have set up ViCare before: Home Assistant keeps your old **Client ID** as an application credential and reuses it automatically, even after you remove the integration.

#### Resolution

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单并选择 **Application credentials**。
3. 选择 **Viessmann ViCare** 凭据，选择三个点 {% icon "mdi:dots-vertical" %} 菜单并选择 **Delete**。
4. 再次添加集成。设置过程现在会再次要求输入应用凭据；请输入您在 [Viessmann 开发者门户](https://app.developer.viessmann-climatesolutions.com)中当前客户端的 **Client ID**。

{% enddetails %}

{% details "Devices are unavailable for a while" %}

### Symptom: The entities of a device are unavailable for a while

The entities of a device become unavailable and come back later. The Home Assistant log shows `GATEWAY_OFFLINE`.

#### Description

The Viessmann cloud loses contact with the gateway from time to time.

#### Resolution

1. Wait. The connection usually comes back on its own.
2. If it does not, power cycle the gateway.

{% enddetails %}

{% details "A device or a value is missing" %}

### Symptom: A device has only a few entities, or a value is missing

Your device has only a few entities, or a value you see in the ViCare app is missing in Home Assistant.

#### Description

The integration only creates entities for the data points that the Viessmann API reports for your device. A missing value most likely needs support in [PyViCare](https://github.com/openviess/PyViCare), the library that reads the data for Home Assistant.

#### Resolution

1. Go to {% my integrations title="**Settings** > **Devices & services**" %}, open the **Viessmann ViCare** integration, and select **Download diagnostics**. The file contains the data points of all your devices, with gateway IDs and credentials replaced by placeholders.
2. Open a [new issue](https://github.com/openviess/PyViCare/issues/new) in the PyViCare repository, name your device model, describe the value you are missing, and attach the diagnostics file.

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。集成移除后，您可以前往 [Viessmann 开发者门户](https://app.developer.viessmann-climatesolutions.com)并删除您为 Home Assistant 创建的客户端，从而移除该 API 客户端（假设它仅被此集成使用）。

{% include integrations/remove_device_service.md %}
