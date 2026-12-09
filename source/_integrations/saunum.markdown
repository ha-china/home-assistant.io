---
description: 将 Saunum 桑拿控制单元集成到 Home Assistant 的说明。
ha_release: 2025.12
ha_domain: saunum
related:
  - url: https://www.saunum.com/
    title: Saunum
  - url: https://saunum.com/en/product/control-devices/
    title: Saunum Leil 产品页面
---

**Saunum** {% term integration "integration 集成" %} 可将您的 [Saunum Leil](https://saunum.com/en/product/control-devices/) 桑拿控制单元与 Home Assistant 集成。[Saunum](https://saunum.com/) 是一家爱沙尼亚公司，致力于打造具有智能功能的先进桑拿加热器和控制系统。

借助 Leil 控制单元，您可以精确控制温度、定制桑拿体验，并监控桑拿的运行状态。

## 支持的设备

以下设备已知可被该集成支持：

- Saunum Leil 触摸屏控制面板

## 前提条件

在设置该集成之前，您需要：

1. 已安装 Saunum Leil 桑拿控制单元并连接到您的网络。
2. 知道控制单元的 IP 地址。您可以在 Leil 触摸面板上找到：
   - 导航至 **Settings** > **Modbus Settings**
   - 记下显示的 IP 地址

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "您的 Saunum Leil 控制单元的 IP 地址。您可以在 Leil 触摸面板的 **Settings** > **Modbus Settings** 下找到它。"
{% endconfiguration_basic %}

{% details "更改温度单位" %}

Home Assistant 中显示的温度单位由您的 Home Assistant 系统设置控制，而不是由该集成或 Leil 触摸面板设置控制。

要在摄氏度和华氏度之间切换：

1. 前往 {% my general title="**Settings** > **System** > **General**" %}。
2. 在 **Unit system** 下，选择以下之一：
   - **Metric** 表示摄氏度（°C）
   - **Imperial** 表示华氏度（°F）
3. 温度实体将自动更新为您所选单位的显示方式。

Saunum Leil 控制单元本身以摄氏度运行，即使在 Leil 触摸面板显示设置中选择了华氏度也是如此。当选择 Imperial 单位系统时，Home Assistant 会自动转换并以华氏度显示温度。温度范围为：

- 摄氏度：40-100°C
- 华氏度：104-212°F

{% enddetails %}

## 使用桑拿

### 开始桑拿会话

1. **开启会话**：将 **Sauna** 气候实体设置为加热模式。
2. **调节目标温度**：使用气候实体的温度旋钮（40-100°C / 104-212°F）。
3. **调节风扇模式**（可选）：控制桑拿空气循环风扇的速度。

会话开始后，桑拿开始加热至目标温度，并在配置的时长结束后自动关闭。在会话进行期间，您无法更改桑拿类型、桑拿时长或风扇时长设置。

{% note %}
桑拿门打开时无法开始桑拿会话。作为安全措施，控制单元会阻止加热启动。在尝试开始加热会话之前，请先关闭桑拿门。您可以使用 **Door open** 二进制传感器监控门的状态。
{% endnote %}

### 桑拿类型预设模式

Saunum Leil 控制单元支持三种桑拿类型预设，可以存储不同的温度、桑拿时长和风扇时长配置。这些预设让您可以快速以不同的设置开始桑拿会话。

您可以使用气候实体的预设模式控件选择当前激活的预设。预设决定了开始桑拿会话时温度、时长和风扇设置的默认值。

{% note %}
预设模式（桑拿类型）只能在桑拿会话未激活时更改。
{% endnote %}

#### 自定义预设名称

预设名称可以在 Saunum Leil 控制单元本身上进行配置。您也可以在 Home Assistant 中自定义预设名称，以匹配您设备上配置的名称：

1. 在 {% my integrations title="**Settings** > **Devices & services**" %} 中前往 Saunum 集成。
2. 为您的 Saunum Leil 设备选择 **Configure**。
3. 为三个桑拿类型预设分别输入自定义名称，以匹配您在 Leil 触摸面板上配置的名称（例如 **Finnish Sauna**、**Quick Session**、**Deep Heat**）。
4. 选择 **Submit** 保存更改。

自定义预设名称将立即出现在气候实体的预设模式选择器中，便于识别和选择您偏好的桑拿配置。

### 风扇模式设置

桑拿加热器内置通风风扇，有助于空气循环并保持温度均匀分布。您可以在桑拿会话进行期间使用气候实体的风扇模式控件调节风扇速度：

- **Off**（0）：风扇关闭
- **Low**（1）：低风扇速度
- **Medium**（2）：中风扇速度
- **High**（3）：高风扇速度

{% note %}
只有在桑拿会话激活（加热模式开启）时才能更改风扇模式。当桑拿关闭时，风扇模式设置不可用。
{% endnote %}

{% warning %}
**火灾和烧伤危险**：留在桑拿加热器上或附近易燃物品（如毛巾、衣物或清洁用品）可能被点燃并引发火灾，导致财产损失、严重伤害或死亡。高温的桑拿表面可能造成严重烧伤。

切勿长时间让加热中的桑拿处于无人看管状态。务必确保通风良好，切勿在桑拿加热器附近或上面放置易燃物品。在开始加热会话之前，请保持桑拿区域没有可燃物品。

{% details "远程控制安全指南" %}

通过 Home Assistant 远程控制桑拿时：

- 在开始远程加热会话之前，务必确认桑拿房内无人。
- 确保桑拿房内或附近没有遗留易燃物品。
- 设置适当的会话时长，以防止长时间无人看管运行。
- 定期监控报警传感器，留意任何安全问题。
- 桑拿表面，尤其是加热器附近，可能造成严重烧伤。桑拿高温时请小心谨慎。

{% enddetails %}

{% endwarning %}

## 支持的功能

**Saunum** 集成提供以下实体。

### Climate（气候）

- **Sauna**
  - **描述**：桑拿的主气候控制，允许您设置目标温度并控制加热。
  - **功能**：温度控制、HVAC 模式（关闭、加热）、风扇模式（关闭、低、中、高）、预设模式（桑拿类型选择）。

### Lights（灯）

- **Sauna light**
  - **描述**：如果灯连接到控制单元，则可控制桑拿照明。
  - **功能**：打开或关闭桑拿灯。

### Numbers（数字）

- **Sauna duration**
  - **描述**：配置桑拿会话在自动关闭之前运行的时长。
  - **单位**：分钟
  - **范围**：1-720 分钟（0-12 小时）
  - **默认值**：未设置时为 120 分钟（2 小时）
  - **备注**：在桑拿会话进行期间无法更改。

- **Fan duration**
  - **描述**：配置桑拿空气循环风扇在自动关闭之前运行的时长。
  - **单位**：分钟
  - **范围**：1-15 分钟
  - **默认值**：未设置时为 15 分钟
  - **备注**：在桑拿会话进行期间无法更改。

### Sensors（传感器）

- **Temperature**
  - **描述**：桑拿房内的当前温度。
  - **单位**：°C（摄氏度）或 °F（华氏度），取决于您的 Home Assistant 单位系统。

- **Heater elements active**
  - **描述**：激活的加热元件数量（0-3）。
  - **用途**：监控加热强度和功耗。

- **On time**
  - **描述**：Leil 触摸屏控制面板自上次重启以来的累计运行时间。
  - **单位**：秒
  - **备注**：该传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。如果您想跟踪使用统计信息，请在实体设置中启用它。

### Binary sensors（二进制传感器）

- **Door open**
  - **描述**：指示桑拿门当前是否打开。
  - **设备类别**：Door
  - **用途**：出于安全和自动化目的监控桑拿门状态。

- **Door open during heating alarm**
  - **描述**：当加热器正在运行时打开桑拿门而触发的安全报警。
  - **设备类别**：Problem
  - **类别**：Diagnostic
  - **用途**：防止过热并确保安全运行的重要安全警报。

- **Door open too long alarm**
  - **描述**：当桑拿门长时间保持打开时触发的报警。
  - **设备类别**：Problem
  - **类别**：Diagnostic
  - **用途**：提醒您可能存在能源浪费或门被遗忘未关。

- **Thermal cutoff alarm**
  - **描述**：当因过热导致热安全切断装置启动时触发的关键安全报警。
  - **设备类别**：Problem
  - **类别**：Diagnostic
  - **用途**：需要立即关注——表示存在严重的过热情况。

- **Internal temperature alarm**
  - **描述**：当内部电子元件温度过高时触发的报警。
  - **设备类别**：Problem
  - **类别**：Diagnostic
  - **用途**：表示控制单元可能存在通风或散热问题。

- **Temperature sensor shorted alarm**
  - **描述**：指示温度传感器短路的诊断报警。
  - **设备类别**：Problem
  - **类别**：Diagnostic
  - **用途**：传感器故障，需要技术维修。

- **Temperature sensor disconnected alarm**
  - **描述**：指示温度传感器断开连接或存在断路的诊断报警。
  - **设备类别**：Problem
  - **类别**：Diagnostic
  - **用途**：传感器连接问题，需要技术维修。

{% important %}
请定期监控报警二进制传感器。任何处于激活状态的报警传感器都表示存在潜在的安全或运行问题，应立即处理。当触发安全报警时，桑拿加热器将自动关闭。
{% endimportant %}

{% include integrations/actions.md %}

## 示例

使用 Saunum 集成可以创建的自动化示例。

### 桑拿就绪通知（带灯光）

当达到目标温度时发送通知并打开桑拿灯。

<!-- markdownlint-disable MD034 -->
{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/sauna-ready-notification-with-light-saunum/986784" %}
<!-- markdownlint-enable MD034 -->

{% details "YAML 配置示例" %}

```yaml
alias: "Sauna ready notification with light"
description: >-
  Sends a notification and turns on the sauna light when the target
  temperature is reached.

mode: restart

variables:
  notification_title: "Sauna is Ready!"
  notification_message: "Your sauna has reached {target_temperature}°C. Enjoy!"

triggers:
  - trigger: state
    entity_id: climate.saunum_leil
    to: heat
    from: "off"

actions:
  - wait_template: >-
      {% set current = state_attr('climate.saunum_leil', 'current_temperature') | float(0) %}
      {% set target = state_attr('climate.saunum_leil', 'temperature') | float(0) %}
      {{ current >= target }}
    continue_on_timeout: false
  - action: light.turn_on
    target:
      entity_id: light.saunum_leil
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "{{ notification_title }}"
      message: >-
        {% set target_temperature = state_attr('climate.saunum_leil', 'temperature') | int %}
        {{ notification_message.replace('{target_temperature}', target_temperature | string) }}

```

{% enddetails %}

## 数据更新

**Saunum** 集成默认每 1 分钟从控制单元{% term polling "polling 轮询" %}一次数据。

## 已知限制

- 该集成使用 Modbus TCP 协议与控制单元通信。请确保您的网络允许 502 端口上的通信。
- 当桑拿会话激活时，无法更改桑拿时长、风扇时长和桑拿类型。
- 该集成不提供重启功能，可以通过 Leil 触摸屏控制面板进行重启。

## 故障排除

{% details "无法连接到设备" %}

**症状：**“无法连接到设备”

在尝试设置该集成时，您收到连接失败的错误消息。

这通常意味着控制单元在您的网络上不可达，或 Modbus TCP 设置不正确。

要解决此问题，请尝试以下步骤：

1. 确认控制单元已通电并连接到您的网络。
2. 在 Leil 触摸面板上检查 IP 地址：
   - 前往 **Settings** > **Modbus Settings**。
   - 确认 IP 地址与您输入的一致。
3. 确保您的 Home Assistant 实例可以访问控制单元：
   - 尝试从您的 Home Assistant 主机系统 ping 该 IP 地址。
   - 检查是否有防火墙或网络分段阻止通信。
4. 确认端口 **502** 可访问：
   - 检查您的路由器和防火墙设置。
5. 确保没有其他设备或软件已在同一 Modbus 连接上与控制单元通信。

{% enddetails %}

{% details "实体显示为不可用" %}

**症状：**所有实体显示为“不可用”

设置成功后，实体已出现但显示不可用状态。

这表示该集成最初成功连接，但现在无法与控制单元通信。

1. 检查控制单元是否仍然通电。
2. 验证 Home Assistant 与控制单元之间的网络连接。
3. 检查控制单元的 IP 地址是否已更改（DHCP）：
   - 考虑在路由器中为控制单元设置静态 IP 地址。
   - 如果 IP 地址已更改，请使用新地址移除并重新添加该集成。
4. 如果通信问题持续存在，请重启 Saunum Leil 控制单元。

{% enddetails %}

## 移除该集成

该集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
