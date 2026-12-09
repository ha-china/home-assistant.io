---
description: 关于如何使用 owserver 将 1-Wire 传感器和开关集成到 Home Assistant 的说明。
ha_release: 0.12
ha_domain: onewire
---

**1-Wire** {% term integration %} 集成将 1-Wire 总线上的设备接入 Home Assistant。1-Wire 是一种低成本总线，在 DIY 项目中非常流行。一对双绞线即可连接多个温度传感器、计数器和输入/输出芯片。

该集成连接到一个 [owserver](https://owfs.org/) 实例，由它与您的 1-Wire 适配器通信。例如，您可以：

- 使用 DS18B20 传感器监测房间、冰柜、鱼缸或供暖管道的温度。
- 使用 DS2423 计数器统计水表、燃气表或电表的脉冲。
- 使用 DS2408 或 DS2413 输入/输出芯片控制继电器并读取触点状态。
- 使用多合一传感器测量湿度、气压或光照。

每个 1-Wire 设备都有一个全局唯一的 ID。前两个字符是设备系列（family），集成据此判断设备类型。例如，`28.FF5C68521604` 是一个 DS18B20 温度传感器（系列 `28`）。

## 支持的设备

支持以下设备系列：

- **`05`**：[DS2405](https://datasheets.maximintegrated.com/en/ds/DS2405.pdf) 可寻址开关
- **`10`**：[DS18S20](https://www.maximintegrated.com/en/products/sensors/DS18S20.html) 温度传感器
- **`12`**：[DS2406](https://datasheets.maximintegrated.com/en/ds/DS2406.pdf) 双路可寻址开关，也用于 TAI-8570 气压传感器
- **`1D`**：[DS2423](https://datasheets.maximintegrated.com/en/ds/DS2423.pdf) 双路计数器
- **`1F`**：[DS2409](https://datasheets.maximintegrated.com/en/ds/DS2409.pdf) 总线分支耦合器，会创建一个没有实体的设备
- **`20`**：[DS2450](https://datasheets.maximintegrated.com/en/ds/DS2450.pdf) 四路模数转换器
- **`22`**：[DS1822](https://datasheets.maximintegrated.com/en/ds/DS1822.pdf) 温度传感器
- **`26`** 和 **`A6`**：[DS2438](https://datasheets.maximintegrated.com/en/ds/DS2438.pdf) 智能电池监测器，常用作多合一传感器
- **`28`**：[DS18B20](https://datasheets.maximintegrated.com/en/ds/DS18B20.pdf) 温度传感器
- **`29`**：[DS2408](https://datasheets.maximintegrated.com/en/ds/DS2408.pdf) 8 通道可寻址开关
- **`30`**：[DS2760](https://pdfserv.maximintegrated.com/en/ds/DS2760.pdf) 电池监测器，常与 K 型热电偶搭配使用
- **`3A`**：[DS2413](https://datasheets.maximintegrated.com/en/ds/DS2413.pdf) 双通道可寻址开关
- **`3B`**：[DS1825](https://datasheets.maximintegrated.com/en/ds/DS1825.pdf) 温度传感器
- **`42`**：[DS28EA00](https://datasheets.maximintegrated.com/en/ds/DS28EA00.pdf) 温度传感器
- **`7E`**：[Embedded Data Systems](https://www.embeddeddatasystems.com/assets/images/supportFiles/manuals/EN-UserMan%20%20OW-ENV%20Sensor%20v13.pdf) 多合一传感器：EDS0065（温度和湿度）、EDS0066（温度和气压）以及 EDS0068（温度、湿度、气压和光照）
- **`EF`**：Hobby Boards 温湿度传感器、土壤湿度计和集线器

系列为 `01`（ID 芯片）和 `81`（适配器 ID 芯片）的设备会被识别，但它们不提供任何实体。

### 基于 DS2438 和 DS2760 的多合一传感器

DS2438 和 DS2760 常被用作通用测量芯片。通过添加标准组件，它们可以测量湿度、气压、光照或热电偶温度。owserver 为这些配置提供了现成的转换，集成会读取这些转换结果：

- **湿度**：在 DS2438 上连接兼容的 Honeywell（HIH3600、HIH4000、HIH5030）或 Humirel（HTM1735）传感器
- **气压**：在 DS2438 上连接 B1-R1-A 气压计
- **照度**：在 DS2438 上连接 S3-R1-A 光照传感器
- **热电偶温度**：在 DS2760 上连接 K 型热电偶

这些芯片的原始测量值也可以作为单独的实体获取。更多详情，请参阅 [DS2438](https://owfs.org/index_php_page_ds2438.html) 和 [DS2760](https://owfs.org/index_php_page_ds2760.html) 的 owfs 文档。

AAG Electronica 的 TAI-8570 将 DS2406 与气压计和温度传感器组合在一起。集成可以读取其气压和温度。

Hobby Boards 曾销售 DIY 1-Wire 板卡。该公司已不再运营，但集成仍然支持其温湿度传感器、土壤湿度计和集线器。

## 不支持的设备

以下设备不受支持：

- 未在[支持的设备](#supported-devices)中列出的设备系列和类型。集成会忽略它们，并在日志中写入警告。
- 无法通过 owserver 访问的 1-Wire 设备，例如未通过 owserver 而直接连接到 Raspberry Pi GPIO 引脚的传感器。

## 前提条件

- 一个 1-Wire 适配器，例如 USB、串口或 I2C 适配器，并将您的设备连接到其上。
- 一个可以访问该适配器的 owserver 实例。owserver 是 [owfs 1-Wire 文件系统](https://owfs.org/)的一部分。您可以在与 Home Assistant 相同的机器上运行它，也可以在网络上另一台机器上运行。如果您使用 {% term "Home Assistant Operating System" %}，可以将 owserver 作为社区 {% term app %} 安装。
- owserver 的主机名或 IP 地址以及端口。默认端口为 `4304`。

{% include integrations/config_flow.md %}

Home Assistant 可以自动发现 owserver，无论是在它向网络广播自身时，还是当它作为 {% term app %} 运行时。在这种情况下，当 Home Assistant 询问时确认设置即可。

{% configuration_basic %}
Host:
  description: "您的 owserver 实例的主机名或 IP 地址。默认为 `localhost`。"
Port:
  description: "您的 owserver 实例的端口。默认为 `4304`。"
{% endconfiguration_basic %}

## 配置选项

您可以更改集成读取 DS18B20 温度传感器（系列 `28`）时使用的精度。较低的精度使传感器响应更快，但准确性较低。所选精度显示在**温度**实体的 `device_file` 属性中，例如 `/28.FF5C68521604/temperature11`。

此选项仅更改 Home Assistant 读取传感器的方式。要更改存储在传感器本身的分辨率，请改用**温度分辨率**选择实体。

要更改选项，请前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **1-Wire**，然后选择该条目上的齿轮图标 {% icon "mdi:cog-outline" %}。保存选项后，Home Assistant 会重新加载该集成。

{% configuration_basic %}
Reset all device customizations:
  description: "将所有设备的选项重置为默认值。"
Customize specific devices:
  description: "选择您要配置的 DS18B20 传感器。随后 Home Assistant 会询问每个所选传感器的**传感器精度**。如果没有连接 DS18B20 传感器，Home Assistant 会显示未找到可配置的设备。"
Sensor precision:
  description: "温度读数的精度：**默认**、**9 位**、**10 位**、**11 位**或 **12 位**。默认为**默认**，即使用存储在传感器中的精度。"
{% endconfiguration_basic %}

## 支持的功能

集成会为它在总线上找到的每个 1-Wire 设备创建一个设备。连接到 DS2409 耦合器的设备会与该耦合器关联。每个实体都有一个 `device_file` 属性，包含该值在 owserver 中的路径，例如 `/28.FF5C68521604/temperature`。

许多实体[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，这样集成就不会从总线读取不必要的数据。您可以在设备页面上启用它们。

### 二元传感器

所有二元传感器默认处于禁用状态。

- **Sensed**、**Sensed A**/**B** 和 **Sensed 0**–**7**
  - **描述**：输入通道的状态
  - **适用于**：DS2405（`05`）、DS2406（`12`）、DS2408（`29`）和 DS2413（`3A`）
- **Hub short on branch 0**–**3**
  - **描述**：集线器分支上是否检测到短路
  - **适用于**：Hobby Boards 集线器（`EF`）

### 选择器

- **温度分辨率**
  - **描述**：存储在温度传感器中的分辨率
  - **选项**：9 位（0.5°C，最快，最长 93.75ms）、10 位（0.25°C，最长 187.5ms）、11 位（0.125°C，最长 375ms）、12 位（0.0625°C，最慢，最长 750ms）
  - **适用于**：DS18B20（`28`）
  - **备注**：此实体默认处于禁用状态

### 传感器

- **温度**
  - **描述**：测得的温度
  - **适用于**：温度传感器（`10`、`22`、`28`、`3B`、`42`）、带 TAI-8570 的 DS2406（`12`）、DS2438（`26`、`A6`）、DS2760（`30`）、Embedded Data Systems（`7E`）以及 Hobby Boards 温湿度传感器（`EF`）
  - **备注**：对于 TAI-8570 默认处于禁用状态
- **湿度**
  - **描述**：测得的相对湿度
  - **适用于**：DS2438（`26`、`A6`）、Embedded Data Systems EDS0065 和 EDS0068（`7E`）以及 Hobby Boards 温湿度传感器（`EF`）
  - **备注**：对于 DS2438 默认处于禁用状态
- **HIH3600 湿度**、**HIH4000 湿度**、**HIH5030 湿度**和 **HTM1735 湿度**
  - **描述**：相对湿度，针对连接到 DS2438 的湿度传感器进行了换算
  - **适用于**：DS2438（`26`、`A6`）
  - **备注**：这些实体默认处于禁用状态
- **原始湿度**
  - **描述**：修正前的相对湿度
  - **适用于**：Hobby Boards 温湿度传感器（`EF`）
- **气压**
  - **描述**：测得的气压，单位为 mbar
  - **适用于**：带 TAI-8570 的 DS2406（`12`）、带 B1-R1-A 的 DS2438（`26`、`A6`）以及 Embedded Data Systems EDS0066 和 EDS0068（`7E`）
  - **备注**：对于 DS2406 和 DS2438 默认处于禁用状态
- **照度**
  - **描述**：测得的光照强度，单位为 lx
  - **适用于**：带 S3-R1-A 的 DS2438（`26`、`A6`）以及 Embedded Data Systems EDS0068（`7E`）
  - **备注**：对于 DS2438 默认处于禁用状态
- **计数器 A**/**B**
  - **描述**：每个计数器输入的脉冲计数
  - **适用于**：DS2423（`1D`）
- **电压 A**–**D** 和 **最新电压 A**–**D**
  - **描述**：每个输入的电压
  - **适用于**：DS2450（`20`）
  - **备注**：**电压**会启动一次新的转换，而**最新电压**读取上一次转换的值。**最新电压**实体默认处于禁用状态
- **VAD 电压**、**VDD 电压**和 **VIS 电压差**
  - **描述**：DS2438 测得的原始电压
  - **适用于**：DS2438（`26`、`A6`）
  - **备注**：这些实体默认处于禁用状态
- **电压**、**VIS 电压梯度**和**热电偶 K 温度**
  - **描述**：DS2760 测得的原始电压，以及所连接 K 型热电偶的温度
  - **适用于**：DS2760（`30`）
  - **备注**：这些实体默认处于禁用状态
- **湿度 0**–**3** 或 **湿润度 0**–**3**
  - **描述**：每个通道的土壤湿度（单位为 cbar）或叶片湿润度（单位为 %），取决于为该通道配置的传感器类型
  - **适用于**：Hobby Boards 土壤湿度计（`EF`）
  - **备注**：使用**叶片传感器**或**湿度传感器**开关更改通道的传感器类型后，请重新加载集成以获取对应的实体

### 开关

所有开关默认处于禁用状态。

- **可编程输入输出**、**可编程输入输出 A**/**B** 和**可编程输入输出 0**–**7**
  - **描述**：打开或关闭输出通道
  - **适用于**：DS2405（`05`）、DS2406（`12`）、DS2408（`29`）和 DS2413（`3A`）
- **锁存器 A**/**B** 和**锁存器 0**–**7**
  - **描述**：输入通道的活动锁存器，记录输入是否发生变化
  - **适用于**：DS2406（`12`）和 DS2408（`29`）
- **电流 A/D 控制**
  - **描述**：打开或关闭 DS2438 的电流测量
  - **适用于**：DS2438（`26`、`A6`）
- **集线器分支 0**–**3**
  - **描述**：打开或关闭集线器分支
  - **适用于**：Hobby Boards 集线器（`EF`）
- **叶片传感器 0**–**3** 和**湿度传感器 0**–**3**
  - **描述**：将每个通道的传感器类型设置为叶片湿润度或土壤湿度
  - **适用于**：Hobby Boards 土壤湿度计（`EF`）

## 1-Wire 自动化示例

1-Wire 传感器和开关常用于监测和控制家中的各种事物。
以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：冰柜温度过高时收到通知

在冰柜中使用 DS18B20 温度传感器，当温度超过 -10°C 持续 10 分钟时向手机发送通知。请将示例中的实体 ID 替换为您的传感器和手机的实体 ID。

- **触发器**：数值状态越过阈值
  - **实体**：您冰柜的**温度**传感器
  - **高于**：`-10`
  - **持续至少**：10 分钟
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "冰柜温度过高时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the freezer gets too warm"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.28_ff5c68521604_temperature
      above: -10
      for:
        minutes: 10
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The freezer temperature is above -10°C."
{% endexample %}

{% enddetails %}

### 自动化：温室变冷时打开加热器继电器

使用温度传感器和连接到 DS2413 输出的继电器来保护植物免受霜冻。此示例在温度降至 5°C 以下时打开继电器。**可编程输入输出**开关默认处于禁用状态，因此请先启用您使用的那个。请将示例中的实体 ID 替换为您的传感器和开关的实体 ID。

- **触发器**：数值状态越过阈值
  - **实体**：您温室的**温度**传感器
  - **低于**：`5`
- **动作**：打开开关
  - **目标**：您继电器的**可编程输入输出 A** 开关

{% details "温室变冷时打开加热器继电器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the greenhouse heater when it gets cold"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.28_a05966040000_temperature
      below: 5
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.3a_0b2c4e000000_programmed_input_output_a
{% endexample %}

{% enddetails %}

## 数据更新

**1-Wire** 集成每 30 秒{% term polling "polling 轮询" %}一次每个实体。

该集成还会每 5 分钟扫描一次总线以查找新设备。新设备及其实体会自动添加，因此连接新传感器后无需重新加载集成。在 DS2409 耦合器上，集成会同时搜索 `main` 和 `aux` 两个分支。

## 已知限制

- 该集成仅连接到 owserver。它无法直接从适配器或 Raspberry Pi 的 GPIO 引脚读取 1-Wire 设备。
- 总线分支仅支持使用 DS2409 耦合器。
- 只有 DS18B20 温度传感器具有配置选项。
- 您从总线上断开的设备不会被自动移除，因为暂时无法访问的设备与已移除的设备看起来是一样的。要移除不再使用的设备，请参阅[移除不再使用的设备](#removing-a-device-you-no-longer-use)。
- 连接新设备后，最多可能需要 5 分钟才会出现在 Home Assistant 中。
- 在 Hobby Boards 土壤湿度计上，传感器类型的更改只有在重新加载集成后才会生效。

## 故障排除

{% details "Home Assistant 无法连接到 owserver" %}

### 症状：设置失败并出现连接错误

设置集成时，您会收到 Home Assistant 连接失败的错误。或者，设置完成后，集成显示**与 1-Wire 服务器通信出错**，后跟主机和端口。

#### 描述

Home Assistant 无法访问您输入的主机和端口上的 owserver。

#### 解决方法

如果 Home Assistant 启动时 owserver 不可访问，集成会自动重试。

1. 检查 owserver 是否正在运行，以及它是否可以访问您的 1-Wire 适配器。
2. 检查主机和端口。默认端口为 `4304`。
3. 如果 owserver 运行在另一台机器上，请检查它是否接受来自您网络的连接，而不仅仅是来自 `localhost`。
4. 如果 owserver 的地址发生了变化，请前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **1-Wire**，然后选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，并选择**重新配置**。输入新的主机和端口。

{% enddetails %}

{% details "总线上的设备未出现" %}

### 症状：已连接的设备在 Home Assistant 中缺失

设备已连接到总线，但 Home Assistant 未显示它。

#### 描述

集成只会添加[支持的设备系列](#supported-devices)中的设备，并且每 5 分钟扫描一次新设备。该设备也可能对 owserver 不可见。

#### 解决方法

1. 等待 5 分钟以进行下一次扫描。
2. 前往 {% my logs title="**设置** > **系统** > **日志**" %}，查找集成忽略未知设备系列或类型的消息。
3. 检查该设备是否出现在 owserver 中，例如使用 `owdir` 命令或在 owhttpd 网页界面中查看。
4. 检查设备的接线。

{% enddetails %}

{% details "部分实体缺失" %}

### 症状：设备的实体数量少于本页所列

设备出现在 Home Assistant 中，但它的部分实体缺失。

#### 描述

许多实体默认处于禁用状态，包括所有二元传感器和开关。某些实体只有在连接了相应硬件时才存在，例如 TAI-8570 传感器。

#### 解决方法

1. 前往 {% my integrations title="**设置** > **设备与服务**" %} 并选择 **1-Wire**。
2. 选择该设备。
3. 选择 **+N 个已禁用的实体**，其中 N 是已禁用实体的数量。
4. 选择该实体，然后选择齿轮图标 {% icon "mdi:cog-outline" %}。
5. 打开**已启用**，并选择**更新**。

{% enddetails %}

{% details "实体不可用" %}

### 症状：实体显示为不可用

实体显示为**不可用**，并且 {% my logs title="**设置** > **系统** > **日志**" %} 中包含一条关于获取数据出错的消息。

#### 描述

Home Assistant 无法从 owserver 读取该值。这通常发生在设备与总线的连接丢失时。

#### 解决方法

1. 检查设备的接线和供电。
2. 检查该设备是否仍出现在 owserver 中。

实体会在下一次成功读取时自动恢复。

{% enddetails %}

{% details "DS18B20 报告 85°C" %}

### 症状：DS18B20 温度传感器报告 85°C

DS18B20 温度传感器突然报告 85°C，尽管实际温度并非如此。

#### 描述

85°C 是 DS18B20 的上电默认值。当传感器在测量过程中断电时会报告该值，例如由于接线问题或使用寄生供电时。无法区分真实的 85°C 读数和错误的读数。

#### 解决方法

1. 检查传感器的接线。
2. 如果可能，请使用单独的供电线为传感器供电，而不是寄生供电。
3. 如果问题仍然存在，您可以创建一个模板传感器 {% term helper %} 来过滤该值。前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %}，创建一个[模板传感器](/home-assistant/integrations/template/)，并使用如下状态模板：

   {% raw %}

   ```jinja
   {% if states('sensor.28_a05966040000_temperature') | float(0) != 85 %}
     {{ states('sensor.28_a05966040000_temperature') }}
   {% else %}
     None
   {% endif %}
   ```

   {% endraw %}

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

### 移除不再使用的设备

集成不会移除您从总线上断开的设备。要移除设备：

1. 将设备从总线上断开。
2. 等待最多 5 分钟，直到下一次总线扫描。
3. 前往 {% my integrations title="**设置** > **设备与服务**" %} 并选择 **1-Wire**。
4. 选择该设备，然后选择三个点 {% icon "mdi:dots-vertical" %} 菜单并选择**删除**。

您只能删除集成在总线上不再找到的设备。如果您之后重新连接该设备，它会在下一次扫描时再次被添加。
