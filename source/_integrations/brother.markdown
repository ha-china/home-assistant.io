---
description: 有关如何将 Brother 打印机集成到 Home Assistant 的说明。
ha_release: 0.104
ha_domain: brother
---

**Brother Printer** {% term integration "integration 集成" %} 允许您从本地 Brother 打印机读取当前数据。

它提供有关打印机状态、剩余墨粉或墨水量，以及硒鼓和打印机其他部件剩余寿命的信息。该集成会监控每个受支持的部件。

## 支持的设备

该集成支持通过 <abbr title="Simple Network Management Protocol">SNMP</abbr> 公开其状态的 Brother 打印机。喷墨打印机和激光打印机均受支持。

## 不支持的设备

以下设备不受该集成支持：

- MFC-8660DN
- MFC-8860DN

## 前提条件

该集成通过 SNMP 从打印机读取数据，因此必须在打印机上开启 SNMP。

1. 在浏览器中打开打印机的 Web 界面，例如 `http://192.168.5.6`。
2. 如果 Web 界面要求输入密码，请登录。对于某些打印机，默认密码印在打印机背面的贴纸上，前面标有 **Pwd**。如果贴纸上没有密码，则默认密码为 `initpass`。
3. 前往 **Network** > **Protocol** 并开启 **SNMP**。
4. 对于某些打印机，您还需要在 SNMP 设置中选择 **SNMPv3 read-write access and v1/v2c read-only access**。

![Brother Printer Web 界面上的 SNMP 设置](/home-assistant/images/integrations/brother/brother-printer-webui.png)

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "Brother 打印机的主机名或 IP 地址，例如 `192.168.5.6`。"
Printer type:
    description: "Brother 打印机的类型：**Ink**（喷墨）或 **Laser**（激光）。"
Port:
    description: "Brother 打印机的 SNMP 端口。可在 **Additional settings** 下找到。默认为 `161`。"
SNMP Community:
    description: "用于设备之间通信的简单密码。可在 **Additional settings** 下找到。默认为 `public`。"
{% endconfiguration_basic %}

## 支持的功能

**Brother Printer** 集成提供以下实体（entity）。

### 二进制传感器

- **Door open**
  - **描述**：打印机舱门已打开
- **Input tray empty**
  - **描述**：进纸盒为空
  - **备注**：此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
- **Input tray missing**
  - **描述**：进纸盒缺失
  - **备注**：此实体默认禁用
- **Low ink**
  - **描述**：墨水量不足（仅限喷墨打印机）
- **Low paper**
  - **描述**：纸张不足
  - **备注**：此实体默认禁用
- **Low toner**
  - **描述**：墨粉量不足（仅限激光打印机）
- **No ink**
  - **描述**：墨水已用尽（仅限喷墨打印机）
- **No paper**
  - **描述**：纸张已用尽
- **No toner**
  - **描述**：墨粉已用尽（仅限激光打印机）
- **Output tray full**
  - **描述**：出纸盒已满
  - **备注**：此实体默认禁用
- **Output tray near full**
  - **描述**：出纸盒即将满
  - **备注**：此实体默认禁用
- **Output tray missing**
  - **描述**：出纸盒缺失
  - **备注**：此实体默认禁用
- **Paper jam**
  - **描述**：纸张卡住
- **Preventive maintenance overdue**
  - **描述**：预防性维护已逾期
  - **备注**：此实体默认禁用
- **Service requested**
  - **描述**：打印机请求维修
  - **备注**：此实体默认禁用

### 传感器

- **Belt unit remaining lifetime**
  - **描述**：传送带单元的剩余寿命百分比
- **Black drum page counter**
  - **描述**：黑色硒鼓打印的总页数
- **Black drum remaining lifetime**
  - **描述**：黑色硒鼓的剩余寿命百分比
- **Black drum remaining pages**
  - **描述**：黑色硒鼓的预计剩余页数
- **Black ink remaining**
  - **描述**：黑色墨水剩余百分比
- **Black toner remaining**
  - **描述**：黑色墨粉剩余百分比
- **B/W pages**
  - **描述**：已打印的黑白页面总数
- **Color pages**
  - **描述**：已打印的彩色页面总数
- **Cyan drum page counter**
  - **描述**：青色硒鼓打印的总页数
- **Cyan drum remaining lifetime**
  - **描述**：青色硒鼓的剩余寿命百分比
- **Cyan drum remaining pages**
  - **描述**：青色硒鼓的预计剩余页数
- **Cyan ink remaining**
  - **描述**：青色墨水剩余百分比
- **Cyan toner remaining**
  - **描述**：青色墨粉剩余百分比
- **Device status**
  - **描述**：当前设备状态或状况
- **Drum page counter**
  - **描述**：使用主硒鼓打印的总页数
- **Drum remaining lifetime**
  - **描述**：主硒鼓的剩余寿命百分比
- **Drum remaining pages**
  - **描述**：主硒鼓的预计剩余页数
- **Duplex unit page counter**
  - **描述**：使用双面打印单元打印的总页数
- **Fuser remaining lifetime**
  - **描述**：定影单元的剩余寿命百分比
- **Ink capture box remaining lifetime**
  - **描述**：墨水收集盒的剩余寿命百分比
- **Laser remaining lifetime**
  - **描述**：激光单元的剩余寿命百分比
- **Magenta drum page counter**
  - **描述**：品红色硒鼓打印的总页数
- **Magenta drum remaining lifetime**
  - **描述**：品红色硒鼓的剩余寿命百分比
- **Magenta drum remaining pages**
  - **描述**：品红色硒鼓的预计剩余页数
- **Magenta ink remaining**
  - **描述**：品红色墨水剩余百分比
- **Magenta toner remaining**
  - **描述**：品红色墨粉剩余百分比
- **Page counter**
  - **描述**：打印机打印的总页数
- **PF Kit 1 remaining lifetime**
  - **描述**：进纸套件 1 的剩余寿命百分比
- **PF Kit MP remaining lifetime**
  - **描述**：多功能纸盒进纸套件的剩余寿命百分比
- **Printer status**
  - **描述**：当前打印机状态（标准化值：`idle`、`printing`、`warmup` 或 `other`）
- **Status**
  - **描述**：设备报告的原始打印机状态文本
  - **备注**：此实体默认禁用。已被 **Printer status** 取代，后者报告一组固定的状态
- **Uptime**
  - **描述**：打印机上次重启的日期和时间
  - **备注**：此实体默认禁用
- **Yellow drum page counter**
  - **描述**：黄色硒鼓打印的总页数
- **Yellow drum remaining lifetime**
  - **描述**：黄色硒鼓的剩余寿命百分比
- **Yellow drum remaining pages**
  - **描述**：黄色硒鼓的预计剩余页数
- **Yellow ink remaining**
  - **描述**：黄色墨水剩余百分比
- **Yellow toner remaining**
  - **描述**：黄色墨粉剩余百分比

{% note %}
并非所有打印机型号都支持列出的所有实体。实体集合取决于打印机型号。
{% endnote %}

## Brother Printer 自动化示例

该集成的二进制传感器让您能够在集成检测到打印机问题时做出响应，例如打印机卡纸或纸张用尽时。
以下是一个帮助您入门的示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：打印机卡纸或纸张用尽时收到通知

使用 **Paper jam** 和 **No paper** 二进制传感器，在打印机需要关注时向您的手机发送通知。请将示例中的实体 ID 替换为您打印机的二进制传感器实体 ID。

- **触发器**：状态改变
  - **目标**：您打印机的 **Paper jam** 和 **No paper** 二进制传感器
  - **到**：Problem
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for notifying about a paper jam or empty paper tray" %}

{% example %}
automation: |
  alias: "Notify when the printer jams or runs out of paper"
  triggers:
    - trigger: state
      entity_id:
        - binary_sensor.hl_l2340d_paper_jam
        - binary_sensor.hl_l2340d_no_paper
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The printer needs attention: paper jam or out of paper."
{% endexample %}

{% enddetails %}

## 数据更新

**Brother Printer** 集成默认每 30 秒从打印机{% term polling "polling 轮询" %}一次数据。

## 已知限制

一些非常老旧的 Brother 打印机使用不同的数据格式，不受支持。该集成在设置过程中会显示相关提示消息。

## 故障排除

{% details "The printer is unavailable after changing the SNMP community" %}

### 症状：更改 SNMP community 后打印机变为不可用

在打印机的 Web 界面中更改 SNMP community 后，打印机的实体在 Home Assistant 中变为不可用。

#### 描述

该集成使用存储在其配置中的 SNMP community。当打印机上的 community 发生变化时，Home Assistant 将无法再从打印机读取数据，直到您更新配置。

#### 解决方法

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Brother Printer**。
3. 选择条目旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。
4. 在 **Additional settings** 下输入新的 SNMP community 并提交表单。

{% enddetails %}

{% details "The integration reports communication or data update problems" %}

### 症状：集成报告通信或数据更新问题

打印机的实体变为不可用，或者 {% my logs title="**Settings** > **System** > **Logs**" %} 中包含有关连接打印机或从中检索数据的消息。

#### 描述

Home Assistant 无法通过 SNMP 访问打印机，或者打印机未响应 SNMP 请求。

#### 解决方法

1. 检查打印机是否已开启，并且在您的本地网络中可以访问。
2. 在打印机的 Web 界面中，检查 SNMP 是否已开启。
3. 在打印机的 Web 界面中，如果该选项可用，请检查是否已选择 **SNMPv3 read-write access and v1/v2c read-only access**。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
