---
description: Plugwise Gateway 平台集成。
ha_release: 0.98
ha_domain: plugwise
---

[Plugwise](https://www.plugwise.com) 提供智能家居设备，让您可以监控和控制您的气候、能源（包括燃气）消耗以及能源生产。这些能源信息可用于[能源仪表盘](/home-assistant/home-energy-management)。

此集成支持连接到您网络中的一个或多个 Plugwise Gateway。您可以使用浏览器、Plugwise App 或 Home Assistant 连接到这些网关。共有 4 种[受支持](#supported-devices)的网关类型：

- 使用 [Adam](https://www.plugwise.com/zone-control/) 进行完整的区域控制，并使用[附加设备](#adam)，例如区域恒温器、智能阀门和智能插头。
- 名为 [Anna](https://www.plugwise.com/product/anna/) 的独立智能恒温器。
- 用于电力和燃气使用监控的设备，简称为 [P1](https://www.plugwise.com/smile-p1)。
- 虽然已不再销售，但仍支持 Stretch，这是一个为其旧款电力产品创建网络连接的网关。

## 前提条件

您网络中的 Plugwise 网关会被自动发现并显示在集成仪表盘上。每个网关都需要其唯一的 8 位字符 ID（位于底部贴纸上）作为密码。请为每个网关重复此过程。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "网关的主机名或 IP 地址。例如：`192.168.1.25`。您可以在路由器中找到它，或在 Plugwise 应用中通过 **Settings** 图标 (&#9776;) > **System** > **Network** 找到。在 Plugwise App 中，要定位特定设备，请在主屏幕上选择 **Gateways**，选择您想要的网关，然后按照前面的说明操作。通常，网关会被自动发现，您无需提供主机名或 IP 地址。"
Username:
  description: "登录网关的用户名。对于大多数设备应为 'smile'，对于 Stretch 则为 'stretch'。"
Password:
  description: "每个网关都需要其唯一的 8 位字符 ID（位于底部贴纸上）作为密码。"
{% endconfiguration_basic %}

### 日程管理

1. **初始设置**：首先，使用 Plugwise 应用或本地 Web 界面创建一个日程，然后为一个或多个恒温器激活它。
2. **更改日程**：使用 **Thermostat schedule** 选择实体（参见[选择实体](#selects)）：
    - 该选择实体显示可用的日程名称以及 **Off** 选项。
    - 要为恒温器停用日程，请选择 **Off**。
    - 如果您尚未创建任何日程，则只有 **Off** 可用。
3. **通过 Home Assistant 控制**：
    - 使用气候卡片激活/停用日程。
    - **Auto** 模式表示日程处于活动状态。
    - **Heat**、**Cool** 或 **Heat/Cool** 模式表示日程处于非活动状态。

{% note %}
只有包含两个或更多日程点的日程才会作为选项显示。
{% endnote %}

## 支持的功能

此集成会显示您配置中的所有 Plugwise 设备，包括硬件设备、多恒温器气候区域以及虚拟开关组。此外，还会显示一个代表您的 Plugwise 网关的设备（例如 Adam、Smile-T 或 P1）。

例如，如果您有一个 Adam 设置，其中包含名为 'Living' 的 Lisa 和名为 'Bathroom' 的 Tom，它们将作为单独的设备显示。连接到网关的供暖/制冷设备将显示为 'OpenTherm' 或 'OnOff'，具体取决于网关与设备的通信方式。如果您有 Plugs（即连接到 Adam 的可插拔开关）或 Aqara Smart Plugs，它们也将作为设备显示。

每个设备都会列出诸如 `binary sensors` 或 `sensors` 之类的实体，具体取决于其功能：例如，集中测量值（如 P1 的 `power`、Anna 或 Adam 上的 `outdoor_temperature`）将被分配给您的网关设备。供暖/制冷设备的测量值（如 `boiler_temperature`）将被分配给 OpenTherm/OnOff 设备。

### 气候实体

#### 二进制传感器

根据您的设置，一个或多个二进制传感器将提供已连接元素的状态。示例包括：

- **Cooling** 与 **Heating** 
  - **描述**：指示您的系统是否正在主动制冷或制热。
- **DHW State**
  - **描述**：指示生活热水是否正在被主动加热。
- **Flame State** 
  - **描述**：如果您的加热器正在消耗燃气，即正在为空间供暖或生活热水加热而点火。

#### 数字（Number）

修改特定的数字类设置可以让您微调您的设置。

- **Maximum boiler temperature setpoint**
  - **描述**：调整空间供暖功能的温度设定点。
- **Temperature offset**
  - **描述**：微调感知温度。

#### 传感器

为您的气候设置提供了大量传感器。示例包括：

- **Setpoint**
  - **描述**：当前区域（Adam）或通用（Anna）的设定点。
- **Indoor temperature**
  - **描述**：对于 Anna、Lisa 或 Jip，这将显示在特定恒温器处测得的温度。
- **Outdoor temperature**
  - **描述**：您的气候网关在线获取的温度。
- **Outdoor air temperature**
  - **描述**：由 HVAC 系统（例如热泵）室外机中的传感器报告的温度。

#### 加热器传感器

许多加热器通过 OpenTherm 共享额外信息，例如使用计数器和状态码。并非每个加热器都提供这些信息，因此这些传感器[默认被禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。它们只会在您的加热器报告这些信息时才被创建。您可以在 **OpenTherm** 设备上找到其中大部分传感器。

- **DHW flow rate**
  - **描述**：当前生活热水流量，单位为升/分钟。
- **Burner starts**、**Heating pump starts**、**DHW burner starts** 和 **DHW pump starts**
  - **描述**：燃烧器或泵启动的总次数。供暖泵是使水在供暖回路中循环的泵，而不是热泵的压缩机。
- **Failed burner starts** 和 **Failed burner flame ignitions**
  - **描述**：燃烧器启动或火焰点火失败的总次数。
- **Burner operation time**、**Heating pump operation time**、**DHW burner operation time** 和 **DHW pump operation time**
  - **描述**：燃烧器或泵运行的总时间，单位为小时。
- **OEM fault code**
  - **描述**：由您的加热器制造商定义的故障码，与加热器报告的完全一致。要了解代码的含义，请查看加热器的手册。许多加热器在没有故障码可报告时会报告 `255`，因此 `255` 并不总是意味着存在故障。
- **Application-specific fault code**
  - **描述**：一组标准的 OpenTherm 故障标志，合并为一个数字。`0` 表示未设置任何标志。每个标志将其自身的值加到该数字上：
    - `1`：需要维修
    - `2`：锁定重置已启用
    - `4`：水压过低
    - `8`：燃气或火焰故障
    - `16`：空气压力故障
    - `32`：水温过高

    例如，`12` 表示水压过低（`4`）和燃气或火焰故障（`8`）。
- **OEM diagnostic code**
  - **描述**：由您的加热器制造商定义的诊断或维修代码。根据您的加热器，此代码也可能显示正常运行状态，因此非 `0` 的值并不总是意味着存在问题。要了解代码的含义，请查看加热器的手册。
- **Maximum modulation level**
  - **描述**：在已连接的 OpenTherm 恒温器上设置的最大调节级别。您可以在恒温器设备上找到此传感器。

#### 选择实体（Select）

- **DHW mode**
  - **描述**：从可用的生活热水模式中选择。
- **Gateway mode**
  - **描述**：从可用的 Adam 网关模式中选择。
- **Regulation mode**
  - **描述**：从可用的 Adam 调节模式中选择。
- **Thermostat schedule**
  - **描述**：从可用的日程中选择，通用（Anna）或当前区域（Adam）。
  - **备注**：请查看[进一步配置](#further-configuration)以了解配置日程的要求。
- **Zone profile**
  - **描述**：从可用的 Adam 区域配置文件中选择。

#### 开关（Switch）

- **Cooling**
  - **描述**：切换是否应启用制冷。

#### 热水器（Water heater）

- **Domestic hot water**
  - **描述**：调整生活热水功能的温度设定点。

### 电力和燃气实体

#### 传感器

提供了大量传感器。示例包括：

- **Electricity consumed point**
  - **描述**：当前由某一相（P1）或某个插头消耗的电力（单位：瓦特）。
  - **网关**：Adam、P1 或 Stretch。
- **Gas Consumed Interval**
  - **描述**：自上一个间隔以来消耗的燃气。
  - **网关**：P1。
- **P1 Net Electricity Point**
  - **描述**：您当前的净用电量，在生产能源时（例如通过太阳能电池板）可以为负值。
  - **网关**：P1。
- **P1 Electricity Produced off-peak cumulative**
  - **描述**：在低谷时段生产的总电量。
  - **网关**：P1。

#### 开关（Switch）

- **Relay**
  - **描述**：打开或关闭插头
  - **网关**：Adam、P1 或 Stretch。

## 数据更新

集成从网关获取数据的时间间隔取决于设备类型。

|设备类型|间隔|
--- | ---
| 气候实体 |60 秒|
| 能源和燃气实体 |10 秒|
| Stretch 实体 |60 秒|

## 动作

### 气候控制动作

有关如何使用可用动作的信息，请参阅[气候](/home-assistant/integrations/climate#list-of-actions)集成。

所有气候网关可用的动作：`climate.set_temperature`、`climate.set_hvac_mode` 和 `climate.set_preset_mode`。

Adam 额外可用的动作：`climate.turn_on`、`climate.turn_off` 和 `climate.toggle`。

{% note %}
这些额外动作会将 Adam 的 **调节模式**（HVAC 系统模式）更改为开或关，从而影响 **所有** 已连接恒温器的运行。打开将激活之前选择的制热或制冷模式。
{% endnote %}

### 日程选择动作

可用动作：`select.select_option`

{% tip %}
可用的日程取决于您已配置的[日程](#schedule-management)。
{% endtip %}

### HVAC 模式

以下 HVAC 模式可用：

- `auto`：恒温器日程处于活动状态 – 恒温器根据用户创建的日程更改预设/设定点。
- `cool or heat`：无活动日程 – 系统被手动设置为制冷或制热模式，根据房间温度相对于恒温器设定点的情况激活。

对于 Adam：

- `off`：调节设置为关闭 – HVAC 系统不制热也不制冷，但生活热水加热功能（如果可用）保持活动状态。

如果您有一台带 Elga 的 Anna：

- `heat_cool`：无活动日程 – 系统处于自动制冷或制热模式，使用活动预设或手动设置的温度来控制 HVAC 系统。

{% note %}
上一个活动的日程的确定方式与长按 Anna 顶部的方式相同。
{% endnote %}

## 网关模式

Adam Gateway 支持多种运行模式，为管理您的供暖和制冷系统提供了灵活性，让您可以根据需要定制系统的行为。

- Normal 模式
  - **描述**：这是默认的运行模式，基于已配置的活动日程和预设运行。非常适合日常操作，可确保最佳的舒适度和能源效率。
  - **备注**：智能恒温器和区域控制继续其自我调节行为，包括根据其预测的需求进行预热或预冷。
- Pause 模式
  - **描述**：Pause 模式会暂时停止制热或制冷操作，禁用所有日程和温度控制。
  - **备注**：适用于不需要气候控制的场景，例如门窗长时间打开通风或正在进行维护工作时。系统将保持空闲状态，直到切换回 Normal 模式或其他运行状态。
- Vacation 模式
  - **描述**：Vacation 模式针对长期不在家的情况优化系统，在保持基本功能的同时减少能源消耗。制热或制冷被设置为最低水平，以防止冻结（冬季）或过热（夏季）。
  - **备注**：非常适合房屋无人居住的长期旅行或假期。活动日程会被覆盖，直到该模式切换回 Normal。

{% tip %}
为获得最佳效果，请确保您的日程和预设已针对 Normal 模式进行适当配置，并使 Vacation 模式设置与您的节能目标保持一致。
{% endtip %}

## 示例

### 基于能源的自动化

一个很好的示例是利用 P1 提供的能源数据自动为您的汽车充电，可在[用于汽车充电的能源管理系统](https://community.home-assistant.io/t/744069)蓝图中找到。

### 基于气候的自动化

使用智能区域控制或恒温器时，过度依赖额外的自动化可能会干扰它们准确预测升温或降温时间的能力。相反，应利用它们的预设模式来优化能源效率、减少环境影响以及降低您的能源账单。以下是一些帮助您入门的示例。

对于高级自定义和完全手动控制，请考虑使用像[高级供暖控制](https://community.home-assistant.io/t/469873)这样的蓝图。如果您选择此路线，我们建议禁用您的 Plugwise 日程，以确保蓝图获得完全控制权。

#### 基于在场的预设模式

下面的示例自动化会在无人在家时将活动预设调整为 'away'，从而减少不必要的制热或制冷。例如，如果您在居家办公日意外前往办公室，系统将节约能源。活动日程稍后会覆盖 'away' 模式，或者您可以创建一个补充自动化，在有人回家时激活另一个预设。

```yaml
automation:
  alias: "Set climate to away when nobody is home"
  triggers:
    # When either occupant leaves for more than 15 minutes
    - trigger: state
      entity_id:
        - person.mom
        - person.dad
      to: not_home
      for:
        minutes: 15
  conditions:
    # If Anna is using the normal "home" preset
    - condition: state
      entity_id: climate.anna
      attribute: preset_mode
      state: home
    # And nobody is home
    - condition: state
      entity_id: person.mom
      entity_id: person.dad
      state: not_home
  actions:
    # Change Anna to Away
    - action: climate.set_preset_mode
      data:
        preset_mode: away
      target:
        entity_id: climate.anna
```

#### 基于日历的 Vacation 模式

下面的示例自动化会将您的 Adam 的网关模式更改为 Vacation 模式（并改回），前提是您有一个[日历](/home-assistant/integrations/calendar)集成，并设置了特定的日历用于无人在家时的事件。

```yaml
automation:
  - triggers:
    - trigger: calendar
      event: start
      # Calendar when your home is vacant
      entity_id: calendar.vacancy
  actions:
    # Change Adam operational mode
    - action: select.select_option
      data:
        option: "vacation"
      target:
        entity_id: select.adam_gateway_mode
  - triggers:
    - trigger: calendar
      event: end
      # Calendar when your home is vacant
      entity_id: calendar.vacancy
      # Offset by some time to allow pre-conditioning
      offset: -04:00:00
  actions:
    # Change Adam operational mode
    - action: select.select_option
      data:
        option: "full"
      target:
        entity_id: select.adam_gateway_mode
```

### 支持的设备

### Adam

一个完整的区域控制系统，也称为 [Adam HA](https://www.plugwise.com/zone-control)，支持：

- On/Off、OpenTherm 制热和制冷支持。
- 运行固件 v3.x 或 v2.3。
- 附加设备：
  - 区域恒温器，例如 Anna、Emma、Lisa 或 Jip（关于连接到 Adam 的 Anna，请参阅下面的警告），
  - 称为 Floor 或 Tom 的阀门控制器，也可以用作区域恒温器
  - 地暖控制器 Koen（注意：Koen 总是附带一个 Plug，它是活动部件），
  - 智能开关，Plug 或 Aqara Smart Plug。

{% note %}
您还可以使用 Adam SA（独立版，不带 Zigbee 棒）让您的普通 OpenTherm 恒温器变得智能。
{% endnote %}

### Anna

一款[智能恒温器](https://www.plugwise.com/product/anna/)，支持：

- On/Off、OpenTherm 制热和制冷支持。
- 运行固件 v4.x、v3.x 或 v1.x。

### P1 (DSMR)

一款 [P1](https://www.plugwise.com/smile-p1) 智能电表监控器，适用于您住宅的单相或多相电网电源连接，包括燃气使用监控。运行固件 v4.x、v3.x 或 v2.x。

#### Anna P1

智能恒温器与能源监控器的[组合](https://www.plugwise.com/product/anna-p1/)可以改变您管理能源的方式。如果您的太阳能装置产生了多余能源并且您需要为此付费，这种组合可确保多余的太阳能电力被高效地重新利用。例如为您的热泵供电，以充分利用可再生能源。您有这样的设置吗？我们很乐意听到您的经验！

### Stretch（停止销售）

用于控制和监控旧款电力开关，例如 Circles 或 Stealths，使用 v3.x 或 v2.x Stretch 固件。

### 不支持的设备

#### Stick

Plugwise 曾销售由 USB 棒（作为控制器）和智能插头（以及其他一些物品）组成的电力产品。此集成不支持 USB 棒。支持通过 Stretch 或 Adam 重复使用这些产品，例如 Circles 和 Stealths。社区正在开发 USB 支持的工作，但尚未准备好成为正式的 Home Assistant 集成。

 - v3.x
 - v2.x

## 故障排除

### 访问本地设备

如果您需要在不使用 Plugwise App 的情况下直接配置网关，可以通过以下方式找到您设备的链接：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择您的集成。
2. 如果您有多个 Plugwise 网关，请选择要配置的那个。
3. 选择网关设备，它应该被称为 'Adam'、'Stretch' 或名称中包含 'Smile'。
4. 在集成条目上，选择打开 {% icon "mdi:dots-vertical" %} 图标左侧的配置 URL。
5. 将打开一个新窗口/标签页，输入 'smile'（或 'stretch'）作为用户名，并输入背面贴纸上的 ID 作为密码。
6. 查阅手册，或在 [Plugwise Support](https://plugwise.com/support/) 页面上点击 'search' 按钮以获取交互式帮助。

### 调整更新间隔

[默认间隔](#data-updates)被视为最佳实践，符合 Plugwise 通常更新其数据的方式。更新过于频繁可能会给您的网关带来相当大的负载，导致意外结果或数据丢失。

{% include common-tasks/define_custom_polling.md %}

### 诊断数据

如果您需要创建 issue 来报告错误或想要检查诊断数据，请使用以下方法检索诊断信息：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择您的集成。
2. 如果您有多个 Plugwise 网关，请选择出现问题的网关。
3. 选择网关设备，它应该被称为 'Adam'、'Stretch' 或名称中包含 'Smile'。
4. 在集成条目上，选择 {% icon "mdi:dots-vertical" %}。
   - 然后，选择 **Download diagnostics**，将下载一个 JSON 文件。
5. 您可以检查下载的文件，或者在需要时将其上传到您的 issue 报告中。

### 重启您的网关

对于每个网关，您的集成中都会有一个重启按钮。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择您的集成。
2. 如果您有多个 Plugwise Smile，请选择出现问题的网关。
3. 选择网关设备，它应该被称为 'Adam'、'Stretch' 或名称中包含 'Smile'。
4. 在集成条目上，在 **Configuration** 部分中找到 'Reboot' 按钮并按下。

## 已知限制

### 日程配置和前提条件

不支持通过此集成创建、修改或删除气候日程。我们建议使用 Plugwise App 或访问本地设备来配置日程。有关如何从 Home Assistant 访问本地设备，请参阅上面的[访问本地设备](#accessing-the-local-device)。

要将您的日程显示为此集成的有效 `select` 选项，请确保该日程至少有两个日程点。

### 连接到 Adam 的 Anna

如果您将 Anna 用作 Adam 区域控制系统的一部分，它将成为区域恒温器，无法配置为智能恒温器。该集成将不会发现您的 Anna，也不允许手动配置。

### 带 Elga 的 Anna

制冷模式只能通过设备上的 **物理开关** 切换（不能通过 Plugwise App 中的开关或使用 Home Assistant）。

Home Assistant 应该能检测到制冷模式的变化。如果没有，请尝试按照下面的说明 **重新加载** Plugwise 集成并报告您的发现。

1. 创建一个包含您的[诊断数据](#diagnostic-data)的 issue。
2. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，并选择您的集成。
3. 在 "**Hubs**" 页面上，使用您的 Anna 旁边的 {% icon "mdi:dots-vertical" %} 图标并选择 "**Reload**"。

### Vacation 预设

`vacation` 预设仅在 Anna 上可用。Adam 有一个 vacation 模式（在 Plugwise App 中称为 Action），它会禁用活动日程并为所有区域设置 vacation 预设。

此外，还有一个 pause 模式，它会禁用活动日程并为所有区域设置 away 预设。

### 空闲的气候动作

您只能在 Adam 上停止气候动作，请参阅[打开 / 关闭](#turn-on--turn-off)。另一种方法是将您的[预设模式](#set-preset-mode)调整为 `no_frost` 以停止任何制热动作。

## 移除集成

此集成遵循标准集成移除流程。在 Home Assistant 或您的 Plugwise 设备上无需执行额外步骤。

{% include integrations/remove_device_service.md %}

这还将移除所有已连接的 Adam 设备（例如 Anna、Tom 或 Lisa）或已连接的 Adam/Stretch 插头。
