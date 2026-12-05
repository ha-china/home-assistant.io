---
description: 有关如何集成基于 SIA 的报警系统的说明。
ha_release: 2021.6
ha_domain: sia
---

**SIA 报警系统**{% term integration %} 集成提供了与多种实现 SIA 协议的报警系统的集成，包括 [Ajax Systems](https://ajax.systems/)。该协议仅支持监听，因此不允许您开启/关闭报警系统，它只是更新状态以反映您的报警情况，并允许您根据该状态采取行动，例如在报警触发时打开所有灯光并拉开窗帘。底层软件包支持不同版本的 SIA，包括 DC-09、DC-04 以及有限的 ADM-CID 子集。如果您的报警系统使用 ADM-CID 标准但无法正常工作，请[在此](https://github.com/eavanvalkenburg/pysiaalarm/issues/new)提交 issue。

要使用此平台，您需要将报警系统设置为使用 SIA 协议进行通信，并在报警系统上配置若干内容。此集成的基本工作原理是 Home Assistant 在一个端口上监听来自报警系统的消息，处理并响应该消息，最后更新 Home Assistant 中的一个或多个实体。

## 报警系统设置（以 Ajax Systems 主机为例）

1. 在主机的设置中，前往监控站页面。
2. 选择“SIA Protocol”。
3. 启用“Connect on demand”。
4. 填写 Account Id - 3-16 个 ASCII 十六进制字符。例如 AAA。
5. 填写 Home Assistant 的 IP 地址。主机必须能够访问此 IP 地址。无需云连接。
6. 填写 Home Assistant 的监听端口。此端口不能被 Home Assistant 所在机器上的其他任何程序使用，请参阅下方关于[端口使用](#port-usage)的说明。
7. 选择首选网络。如果主机和 Home Assistant 在同一网络中，首选以太网。多网络情况未经测试。
8. 启用定期报告。这是报警系统向监控站报告的时间间隔，默认为 1 分钟。此组件在将报警系统标记为不可用之前增加了 30 秒，以应对 Ajax 与 Home Assistant 之间的轻微延迟以及 Home Assistant 的异步特性。
9. 建议使用加密，但这是可选的。密码为 16、24 或 32 个 ASCII 字符。

{% include integrations/config_flow.md %}

{% configuration_basic %}
port:
  description: 您的报警系统将用于通信的端口，必须按照上述说明在报警系统中设置。
account:
  description: 用于通信的主机账户。3-16 个 ASCII 十六进制字符。必须按照上述说明在报警系统中设置。
encryption_key:
  description: 编码密钥。16、24 或 32 个 ASCII 字符。必须与主机属性中的设置相同。
ping_interval:
  description: 报警系统发送“自动通信测试报告”消息所使用的 ping 间隔（以分钟为单位），该组件在将该账户的所有实体（报警和二进制传感器）标记为不可用之前会增加 30 秒。必须在 1 到 1440 分钟之间。
zones:
  description: 您的报警系统中配置的防区数量。
additional_account:
  description: 用于询问是否需要添加其他账户，如果需要，在检查当前输入后会打开下一个账户的对话框。
{% endconfiguration_basic %}

ASCII 字符为 0-9 和 ABCDEF，因此账户类似于 `346EB`，加密密钥使用相同的字符，但长度必须为 16、24 或 32 个字符。

### 关于监控多个报警系统的说明

如果您有多个想要监控的账户（报警系统），可以选择让它们都通过同一端口通信，在这种情况下，使用对话框中的附加账户复选框来设置下一个账户，并重复此操作直到全部设置完成。您也可以选择让它们在不同的端口上运行，在这种情况下，使用不同的端口将此组件设置两次。

### 端口使用

此组件使用的端口必须是您的 Home Assistant 实例所在机器上没有其他进程使用的端口。如果您有复杂的网络设置，或者想要监控其他位置的报警系统，您很可能需要为此打开防火墙和/或创建网络路由。该集成只会监听进入该端口的消息，不会主动发送，只会向报警系统回复确认。

### 实体

在初始版本中，设置完成后，您会看到每个账户和防区组合对应一个 alarm_control_panel。该实体将具有 5 个属性，反映为该账户和防区收到的所有消息，包括 `last_code`、`last_zone`、`last_message`、`last_id`、`last_timestamp` 字段。alarm_control_panel 的状态本身会根据一个值的子集进行更改，包括但不限于以下代码：`CA`、`CB`、`CG`、`BA`、`TA`、`OA`、`NC`、`NL`，完整列表请查看 GitHub 上的代码。如果您预期状态会发生变化但没有变化，请记录当时的代码，并在 GitHub 上创建一个 issue。

### 事件

通过 SIA 进入您系统的每个事件也会被转发到 Home Assistant 的内部事件总线，从而可以直接根据收到的代码触发自动化。这些事件创建时 event_type 设置为 `sia_event_<port>_<account>`。event_data 包含许多字段，详情见下文。

{% details "Fields in event_data for HA events emitted by the SIA integration." %}

- message_type
- receiver
- line
- account
- sequence
- content
- ti
- id
- ri (also known as `zone`)
- code
- message
- x_data
- timestamp
- event_qualifier
- event_type
- partition
- extended_data (list)
  - identifier
  - name
  - description
  - length
  - characters
  - value
- sia_code
  - code
  - type
  - description
  - concerns

{% enddetails %}
