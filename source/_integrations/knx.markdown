---
description: 将 KNX 组件与 Home Assistant 集成的说明。
featured: true
ha_release: 0.24
ha_domain: knx
---

[KNX](https://www.knx.org) {% term integration %}（集成）将 Home Assistant 连接到您的 KNX 安装，让您可以控制 KNX 设备、响应报文，并将其他集成的实体状态变化转发到您的 KNX 总线。

此集成需要一个本地 KNX/IP 接口或路由器来建立 Home Assistant 与您的 KNX 总线之间的连接。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [气候](#climate)
- [卷帘](#cover)
- [日期](#date)
- [日期时间](#datetime)
- [风扇](#fan)
- [灯光](#light)
- [通知](#notify)
- [数字](#number)
- [场景](#scene)
- [选择](#select)
- [传感器](#sensor)
- [开关](#switch)
- [文本](#text)
- [时间](#time)
- [天气](#weather)

{% include integrations/config_flow.md %}

### KNX 连接

选择连接到 KNX 总线的连接类型。此集成支持以下连接方式：

- “自动”会在启动时执行网关扫描，以查找 KNX IP 接口，并通过隧道进行连接。如果在设置开始时网关扫描未成功，则此选项不可用。
- “隧道”将通过隧道连接到特定的 KNX IP 接口。
- “路由”将使用组播与 KNX IP 路由器通信。

有关 KNX 连接类型的更多信息，请参阅[连接](#connection)。

### 隧道特定设置

如果在设置过程中发现了多个隧道设备，您可以选择特定的隧道设备。如果没有发现任何设备，您可以手动配置连接信息。

{% configuration_basic %}
KNX tunneling type:
  description: "`UDP`、`TCP` 或 `Secure Tunneling`"
Host:
  description: "KNX/IP 隧道设备的 IP 地址或主机名。"
Port:
  description: "KNX/IP 隧道设备使用的端口。"
Route back / NAT mode:
  description: "如果您的 KNXnet/IP 隧道服务器位于 NAT 之后，请启用此选项。仅适用于 UDP 连接。"
Local IP interface:
  description: "用于 Home Assistant 连接的本地 IP 或接口名称。留空以使用自动发现。"
{% endconfiguration_basic %}

#### 隧道端点

选择用于连接的隧道端点。此步骤仅适用于 `TCP` 或 `Secure Tunneling` 连接类型。

### 路由特定设置

{% configuration_basic %}
Individual address:
  description: "Home Assistant 用于发送报文的 KNX 个体地址。此地址不应被您安装中的任何其他设备使用。"
KNX IP Secure Routing:
  description: "如果您的安装使用符合 KNX IP Secure 标准的加密通信，请选择此项。此设置需要兼容的设备和配置。下一步将提示您输入凭据。"
Multicast group:
  description: "您的安装所使用的组播组。默认为 `224.0.23.12`"
Multicast port:
  description: "您的安装所使用的组播端口。默认为 `3671`"
Local IP interface:
  description: "用于 Home Assistant 连接的本地 IP 或接口名称。留空以使用自动发现。"
{% endconfiguration_basic %}

### KNX IP Secure 特定设置

有关如何获取此配置步骤所需的文件或密钥，请参阅[连接](#connection)。

## 重新配置

您可以随时通过集成设置更改 KNX 连接配置。当您需要更新钥匙串（Keyring）文件或切换到其他连接类型时，这非常有用。

1. 前往 {% my integrations icon title="**设置** > **设备与服务**" %}。
2. 选择 **KNX**。
3. 点击三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新配置**。

### 配置 KNX 接口

重新配置您的连接设置。更多信息请参见上文。

### 导入 KNX 钥匙串

提供一个新的钥匙串文件供集成使用。有关如何获取此文件，请参阅 [KNX Secure](#knx-secure)。

{% include integrations/option_flow.md %}

{% configuration_basic %}
State updater:
  description: "设置定期从 KNX 总线读取状态地址的默认行为。"
Rate limit:
  description: "每秒发出的最大报文数。`0` 表示禁用限制——这是推荐设置。"
Group monitor history:
  description: "打开组监视器时加载的报文历史小时数。"
Retention period:
  description: "保留报文历史的天数。较旧的报文会在夜间清理期间自动删除。将其设置为 `0` 可在每晚删除所有报文历史。"
Telegram storage backend:
  description: "KNX 报文的存储位置。选择 **Internal storage (Default)** 将其保存在内部 SQLite 报文存储中，或选择 **PostgreSQL (External)** 将其存储在单独的 PostgreSQL 数据库中。详情请参阅 [PostgreSQL 报文存储](#postgresql-telegram-store)。"
{% endconfiguration_basic %}

### PostgreSQL 报文存储

默认情况下，Home Assistant 将 KNX 报文历史存储在内部 SQLite 报文存储中。如果您希望将此历史保存在外部数据库中，请选择 **PostgreSQL (External)** 存储后端。当您想在专用的时间序列数据库中长期保存报文历史、使用其他工具查询它，或与分析工具共享它时，这会非常有用。

PostgreSQL 后端可与任何 PostgreSQL 服务器配合使用。当 [TimescaleDB](https://www.timescale.com/) 扩展可用时，会自动使用它：报文存储在超表（hypertable）中，较旧的数据会被压缩。如果没有该扩展，报文将存储在功能完全相同的常规 PostgreSQL 表中。Home Assistant 首次连接时会创建所需的表（并在可用时启用 TimescaleDB 扩展）。数据库必须已经存在，并且您提供的账户需要具有在其中创建表的权限。

当您选择 **PostgreSQL (External)** 并继续时，Home Assistant 会询问连接详情，并在保存之前检查它是否可以访问该服务器：

{% configuration_basic %}
Host:
  description: "PostgreSQL 服务器的主机名或 IP 地址。"
Port:
  description: "PostgreSQL 服务器监听的端口。默认为 `5432`。"
Username:
  description: "用于连接 PostgreSQL 服务器的用户名。"
Password:
  description: "账户的密码。留空以保留当前密码。"
Database name:
  description: "用于存储报文的现有数据库的名称。"
Use TLS:
  description: "使用 TLS 加密与 PostgreSQL 服务器的连接。"
{% endconfiguration_basic %}

{% note %}
连接检查会确认 Home Assistant 可以访问该服务器并登录。TimescaleDB 会被自动检测，并非必需。
{% endnote %}

## 基本配置

要使用 KNX 集成提供的各种平台，您需要通过 KNX 面板进行设置，您可以从 **设置** > **连接** > **KNX** 打开该面板，或者将相应的配置 yaml 添加到您的 {% term "`configuration.yaml`" %} 中。如果您希望将 YAML 部分安排在专用文件中，请参阅[拆分配置](/home-assistant/docs/configuration/splitting_configuration/)。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
knx:
  # configure platforms directly in configuration.yaml
  binary_sensor:
    - name: "My first binary sensor"
      state_address: "1/2/3"
    # etc...
  # or outsource platform configuration to separate files
  sensor: !include knx_sensor.yaml
```

请参阅下文各平台的专门章节，了解如何正确配置它们。

### 实体建议

您无需手动设置每个实体，可以让 KNX 面板为您的安装建议实体。建议基于[项目数据](#project-data)。如果 KNX 集成还没有项目数据，请先在 KNX 面板中上传您的 ETS 项目文件。

要查看建议，请前往 KNX 面板中的 **实体** 并添加一个实体。在您选择实体类型的页面上，选择 **显示建议**。您可以调整建议的名称，选择您想要的建议，并一次性创建所有实体。

建议来自三个来源：

- **现有实体**：您已在 KNX 面板中设置的某个实体的配置，针对在同一设备上以及以相同方式编程的设备上以相同方式接线的通道进行建议。
- **功能块**：较新的 KNX 应用程序所提供的设备通道信息。
- **建筑功能**：您在 ETS 中添加到建筑结构房间中的功能，例如灯光、遮阳、供暖和插座。

如果某个建议使用了您的某个实体已经使用的组地址，面板会对其进行标记并指明该实体。

### 组地址

组地址以字符串或整数形式配置，格式为三级 GA 结构的 "1/2/3"、两级 GA 结构的 "1/2" 或自由 GA 结构的 "1"。

Home Assistant KNX 集成使用配置的 `state_address` 或 `*_state_address` 来更新功能的状态。这些地址会在启动时以及一小时内没有收到报文时（默认 `sync_state`）通过 GroupValueRead 请求进行读取。

可以为每个 KNX 平台的所有功能（`expose` 和 `notify` 除外）配置被动/监听组地址。这允许使用多个组地址来更新其功能的状态（例如，灯光的亮度）。当组地址配置为字符串列表时，第一项是主动发送或状态读取地址，其余项被注册为被动地址。此模式的行为与 ETS 配置中类似，其中第一个是“发送”地址，其他仅用于更新组对象。

如果您的 KNX 设备提供主动状态组对象，建议使用 `*_state_address` 而不是被动地址，因为它可以降低配置复杂性并避免错误状态（例如，当通道被逻辑锁定时）。

```yaml
knx:
  switch:
    - name: "Switch without passive addresses"
      address: "1/1/1" # this is the address that will be sent to
      state_address: "8/8/8"  # this is the address GroupValueRead requests are sent to
    - name: "Switch with passive addresses"
      address:
        - "1/1/1" # this is the address that will be sent to
        - "1/1/2" # this and following are passive addresses
        - "1/1/3"
      state_address:
        - "8/8/8" # this is the address GroupValueRead requests are sent to
        - "8/8/2" # this and following are passive addresses
        - "8/8/3"
```

## 连接

连接参数在集成设置期间配置，之后可以在集成设置中进行修改。

### KNX Secure

KNX 集成同时支持 IP Secure 和 Data Secure。

#### IP Secure

IP Secure 凭据可以通过两种方式提供：

1. 使用 `.knxkeys` 文件：此文件可以从 ETS 导出并导入到集成设置中。
2. 手动配置：如果您不使用 Data Secure，可以在集成设置中手动输入所需的 IP Secure 凭据。

#### Data Secure

Data Secure 凭据始终来自 `.knxkeys` 文件。您可以从集成设置中导入或更新钥匙串文件。

{% important %}

在导出钥匙串文件之前，请将 Home Assistant 将使用的所有受保护组地址分配给接口的隧道端点或 ETS 中的虚拟设备。

{% endimportant %}

更新受保护的组时，请确保所有参与的设备、路由器和耦合器的应用程序也已更新。进行更改后，将更新后的钥匙串文件加载到 Home Assistant 中。

### 隧道

隧道使用 KNX IP 接口连接到 KNX 总线。大多数 KNX IP 路由器也支持隧道连接。这是推荐的连接类型，在集成设置中选择“自动”连接时也会使用此类型。

对于现代接口（支持 TCP 或 IP Secure），您可以选择要使用的特定隧道端点。请确保 Home Assistant 是连接到此隧道端点的唯一客户端。
在 ETS 中，建议将您要使用的组地址连接到 Home Assistant 所使用的隧道端点。对于受保护的组地址，这是强制性的。

如果您使用 KNX IP Secure 隧道或 Data Secure，请从 ETS 导出钥匙串文件，并在 KNX 集成设置中导入。

![在 ETS 6 中设置隧道端点](/home-assistant/images/integrations/knx/knx_ets_tunnel.png)

{% note %}

如果您希望 Home Assistant 使用特定的个体地址，可以在 ETS 中更改所使用的隧道端点的地址。

{% endnote %}

{% details "Manual IP Secure tunneling credentials" %}

如果您选择手动配置 IP Secure 隧道，您将需要以下内容：

1. User-ID：使用 2 或更高的 User-ID。（ID 0 和 1 为保留）。
ETS 中的第一个隧道端点通常使用 User-ID `2`，第二个使用 `3`，依此类推。
2. 用户密码。
3. 设备认证码（可选）。

![在 ETS 中获取隧道 User-ID 和密码](/home-assistant/images/integrations/knx/knx_ets_tunnel_password.png)

以下截图将展示如何在 ETS 中找到设备认证码。

![在 ETS 中获取设备认证码](/home-assistant/images/integrations/knx/knx_ets_authentication_code.png)

{% enddetails %}

### 路由

路由通过 IP 组播与 KNXnet/IP 路由器通信。

使用路由时：

1. 在 ETS 中与您的路由器相同的拓扑层级添加一个虚拟设备。
2. 为该虚拟设备分配在 KNX 集成设置中配置的相同个体地址。
3. 将 Home Assistant 将使用的所有组地址连接到该虚拟设备。
这可确保路由器和耦合器保持更新的过滤表，并支持在 Home Assistant 中使用受保护的组地址。
4. 如果您使用 KNX IP Secure 路由或 Data Secure 组，请从 ETS 导出钥匙串文件，并在 KNX 集成设置中导入。

![在 ETS 6 中设置路由虚拟设备](/home-assistant/images/integrations/knx/knx_ets_dummy.png)

{% details "Manual IP Secure routing credentials" %}

如果您选择手动配置 IP Secure 路由，您将需要骨干密钥（backbone key）。可以在 ETS 的“项目安全”报告中找到它。

![ETS 项目安全报告中的骨干密钥](/home-assistant/images/integrations/knx/knx_ets_backbone_key.png)

{% enddetails %}

## 数据更新

此集成使用 KNX/IP 协议实时接收总线上出现的报文。当集成加载时，它会主动请求初始化已配置实体所需的数据。更多详情请参阅[组地址](#group-addresses)。

“KNX 接口”设备的诊断实体的状态每 10 秒{% term polling polled %}（轮询）一次。

## 项目数据

项目数据包含您安装中的组地址及其名称和数据点类型、其设备以及其建筑结构。借助它，KNX 集成可以解码报文、在组监视器和触发器数据中为组地址命名，并[建议实体](#entity-suggestions)。您可以在 KNX 面板中上传项目文件。

### 从其他程序提供项目数据
其他集成和工具可以替换项目数据，替换为已解析为 [xknxproject](https://github.com/XKNX/xknxproject) 格式的数据，该库是 KNX 集成用于读取项目文件的库。例如一个项目编辑器，可以在您编辑项目时让 Home Assistant 保持最新。

- 集成调用 `homeassistant.components.knx.async_set_project(hass, project)`。
- 外部工具发送 WebSocket 命令 `knx/set_knx_project`，并在 `project` 中携带数据。这需要管理员账户。

```json
{
  "id": 1,
  "type": "knx/set_knx_project",
  "project": {
    "info": {
      "xknxproject_version": "3.11.1",
      "group_address_style": "ThreeLevel",
      "...": "..."
    },
    "group_addresses": { "...": "..." },
    "...": "..."
  }
}
```

数据必须符合随 Home Assistant 安装的 xknxproject 版本的格式，精确到其次要版本。在存储任何内容之前都会进行验证。无效或不兼容的数据会被拒绝并报错，当前项目保持不变。有效的数据会被存储，并像上传的项目文件一样使用。

每次调用都会存储整个项目。在项目编辑期间更新它的工具应该在更改短暂停顿后发送，而不是在每次单独更改后都发送。

WebSocket 命令在一条消息中发送整个项目，该消息限制为 4&nbsp;MiB。更大的消息会关闭连接。更大的项目数据可以通过 Python 使用 `async_set_project` 提供。

## 触发器

KNX 集成提供了自己的触发器平台，可用于自动化中。

### Telegram 触发器

`knx.telegram` 触发器可用于在收到或发送 KNX telegram 时触发自动化。

{% note %}
此触发器也由 `KNX Interface` 设备作为设备触发器提供。它支持在自动化构建器 UI 中设置选项，但不支持设置特定的 <abbr title="data point type">DPT</abbr>（`type`）来解码有效载荷，因为它始终依赖于项目数据。
{% endnote %}

{% configuration %}
destination:
  description: 触发器应监听的组地址或组地址列表。如果未设置或为空列表，触发器将监听所有组地址。
  type: [string, list]
  required: false
type:
  description: 如果设置，有效载荷将按触发器数据中给定的 DPT 进行解码。未设置时，DPT 来自项目数据。KNX 传感器类型是有效值，参见 [KNX Sensor](#sensor)（例如 "2byte_float" 或 "percent"）。
  type: [string, integer]
  required: false
group_value_write:
  description: 如果设置为 `false`，触发器不会在 GroupValueWrite telegram 上触发。
  type: boolean
  default: true
  required: false
group_value_response:
  description: 如果设置为 `false`，触发器不会在 GroupValueResponse telegram 上触发。
  type: boolean
  default: true
  required: false
group_value_read:
  description: 如果设置为 `false`，触发器不会在 GroupValueRead telegram 上触发。
  type: boolean
  default: true
  required: false
incoming:
  description: 如果设置为 `false`，触发器不会在收到的 telegram 上触发。
  type: boolean
  default: true
  required: false
outgoing:
  description: 如果设置为 `false`，触发器不会在发送的 telegram 上触发。
  type: boolean
  default: true
  required: false
{% endconfiguration %}

#### 可用的触发器数据

除了[标准自动化触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)之外，`knx.telegram` 触发器平台还有额外的触发器数据可供使用。

- `trigger.destination` 目标组地址
- `trigger.destination_name` 目标组地址名称
- `trigger.direction` Telegram 方向
- `trigger.dpt_main` 目标组地址主数据点类型编号
- `trigger.dpt_sub` 目标组地址子数据点类型编号
- `trigger.dpt_name` DPT 值类型名称 - 参见传感器值类型
- `trigger.payload` 原始 telegram 有效载荷。DPT 1、2 和 3 产生 0..255 的整数；其他 DPT 产生 0..255 整数的列表
- `trigger.source` 源个体地址
- `trigger.source_name` 源名称
- `trigger.telegramtype` Telegram 的 APCI 类型
- `trigger.timestamp` 时间戳
- `trigger.unit` 根据组地址 DPT 得出的单位
- `trigger.value` 根据 DPT 解码的 telegram 有效载荷

| 模板变量                   | 类型                        | 需要项目数据           |
|----------------------------|-----------------------------|-----------------------|
| `trigger.destination`      | string                      | 否                    |
| `trigger.destination_name` | string                      | 是                    |
| `trigger.direction`        | string                      | 否                    |
| `trigger.dpt_main`         | integer                     | 是                    |
| `trigger.dpt_sub`          | integer                     | 是                    |
| `trigger.dpt_name`         | string                      | 是                    |
| `trigger.payload`          | integer or list of integers | 否                    |
| `trigger.source`           | string                      | 否                    |
| `trigger.source_name`      | string                      | 是                    |
| `trigger.telegramtype`     | string                      | 否                    |
| `trigger.timestamp`        | timestamp                   | 否                    |
| `trigger.unit`             | string                      | 是                    |
| `trigger.value`            | any                         | 是                    |

对于需要项目数据的值：如果未找到相关信息，或者未提供项目文件，数据将被设置为 `null`。

#### 示例

自动化配置示例

```yaml
- alias: "Single group address trigger"
  triggers:
    - trigger: knx.telegram
      destination: 1/2/3
      group_value_read: false
      outgoing: false
  conditions: "{{ trigger.value == 0 }}"
  actions: []
```

触发器数据示例

```yaml
variables:
  triggers:
    id: "0"
    idx: "0"
    alias: null
    destination: 1/2/3
    destination_name: Light office brightness
    direction: Incoming
    dpt_main: 5
    dpt_sub: 1
    dpt_name: percent
    payload:
      - 255
    source: 1.0.51
    source_name: Dimming actuator 1
    telegramtype: GroupValueWrite
    timestamp: "2024-01-09T10:38:28.447487+01:00"
    unit: "%"
    value: 100
context: null
```

## 事件

{% tip %}
对于自动化触发器，建议使用 [knx.telegram](#telegram-trigger) 触发器而不是 `knx_event`。
{% endtip %}

```yaml
knx:
  event:
    - address:
        - "0/1/*"
    - address:
        - "1/2/*"
        - "1/3/2-4"
      type: "2byte_unsigned"
    - address:
        - "3/4/5"
      type: "2byte_float"
```

{% configuration %}
address:
  description: 定义用于匹配 KNX 组地址的模式列表。目标地址与其中任一模式匹配的 telegram 将作为 `knx_event` 发送到 Home Assistant 事件总线。
  required: true
  type: [list, string]
type:
  description: "`knx_event` 事件中的 telegram 有效载荷将使用同一块中为地址配置的类型（DPT）进行解码。解码后的值将写入事件数据的 `value` 键。如果未配置，`value` 键将为 `None` - `data` 键仍将保存原始有效载荷（对 DPT 1、2、3 使用此方式）。所有传感器类型都是有效类型 - 参见 [KNX Sensor](#sensor)（例如 \"2byte_float\" 或 \"1byte_signed\"）。"
  type: [string, integer]
  required: false
{% endconfiguration %}

每个目标字段与地址模式匹配的 telegram 都将作为包含以下数据属性的 `knx_event` 事件在事件总线上发布

- `data` 包含原始有效载荷数据（例如 1 或 "[12, 55]"）。
- `destination` telegram 发送到的 KNX 组地址，以字符串表示（例如 "1/2/3"）。
- `direction` telegram 的方向，以字符串表示（"Incoming" / "Outgoing"）。
- `source` 发送者的 KNX 个体地址，以字符串表示（例如 "1.2.3"）。
- `telegramtype` telegram 的 APCI 服务。"GroupValueWrite"、"GroupValueRead" 或 "GroupValueResponse" 会生成 knx_event。
- `value` 如果为该地址配置了 `type`，则包含解码后的有效载荷值。对于 "GroupValueRead" telegram 将为 `None`。

{% include integrations/actions.md %}

## 用于 AI 对话代理的 KNX 工具

KNX 集成注册了一个名为 **KNX** 的 <abbr title="Large Language Model">LLM</abbr> <abbr title="application programming interface">API</abbr>。它为对话代理提供了一组工具，用于检查您的 KNX 安装、与总线交互以及创建和管理 KNX 实体；通过 [Model Context Protocol](/home-assistant/integrations/mcp_server/)，外部 <abbr title="Model Context Protocol">MCP</abbr> 客户端也可以使用这些工具。

借助这些工具，代理可以回答诸如“哪个设备向 1/2/3 发送了最后一个 telegram？”、“1.1 线路上连接了什么？”或“4/0/1 上的当前温度是多少？”之类的问题。这些都不需要为相关组地址配置 Home Assistant {% term entity %}。代理还可以为您设置实体，例如“为客厅中的所有调光通道创建灯”。

### 启用 KNX 工具

{% important %}
只有管理员才能使用 KNX 工具。
来自其他用户的请求无法使用它们。
对于未与用户关联的请求（例如来自语音卫星的请求）也是如此。
这些工具包括向总线写入的工具，以及创建、更改和删除实体与设备的工具。

仅在您信任其可以向 KNX 总线写入以及在 Home Assistant 中添加、更改和移除 KNX 实体和设备的代理上启用 KNX API。
{% endimportant %}

KNX API 默认不使用。请在提供您的对话代理的 {% term integration %} 上选择它，例如 [Anthropic](/home-assistant/integrations/anthropic/)、[Google Generative AI](/home-assistant/integrations/google_generative_ai_conversation/)、[OpenAI](/home-assistant/integrations/openai_conversation/) 或 [Ollama](/home-assistant/integrations/ollama/)：

1. 转到 {% my integrations icon title="**Settings** > **Devices & services**" %}。
2. 选择对话代理集成，然后选择**配置**。
3. 将 **KNX** 添加到 **AI tools**。

要改为从外部 MCP 客户端使用这些工具，请使用 [Model Context Protocol](/home-assistant/integrations/mcp_server/) 集成。当**Expose all AI tools**开启或在 **AI tools** 中选择了 **KNX** 时，其主 URL 会暴露 **KNX**。您也可以将客户端指向 `/api/mcp/knx`，这需要管理员账户。

### 可用的工具

这些工具按组组织。如果某个工具无法运行，它会向代理报告原因，例如未加载 ETS 项目或 telegram 存储不可用。

#### Telegram 历史

`query_telegrams`、`get_last_values`、`count_telegrams`、`get_store_stats` 和 `get_store_capabilities` 搜索并汇总集成记录的 telegram。它们需要存在 telegram 历史。参见[集成选项](#reconfiguration)中的**Retention period**。

#### ETS 项目

`get_project_info`、`list_group_addresses`、`describe_group_address`、`list_devices`、`list_communication_objects`、`list_functions`、`describe_function` 和 `get_topology` 回答有关您安装的问题：组地址及其名称、设备及其通信对象、功能块，以及区域和线路拓扑。
`list_channels`、`describe_channel` 和 `find_similar_channels` 查看设备的通道，例如开关执行器的一个输出。
它们显示哪些通信对象和组地址属于某个通道，并在整个安装中查找同类通道。
所有这些工具都需要在 KNX 面板中上传项目文件。

#### 数据点类型

`list_dpts`、`describe_dpt`、`encode_value` 和 `decode_payload` 查找 <abbr title="data point types">DPT</abbr> 并在本机值和原始有效载荷之间进行转换。它们既不需要项目也不需要总线连接。

#### 实时总线访问

`get_connection_status`、`read_group_value`、`send_group_value_read` 和 `send_group_value_write` 报告连接状态，并从总线上的组地址读取或向其写入。`send_group_value_write` 会向您的安装发送 telegram，就像组监视器所做的那样。

#### 实体和设备

这些工具以与 KNX 面板相同的方式设置和管理 KNX 实体。

`list_entity_suggestions`、`get_entity_schema`、`validate_entity`、`create_entity` 和 `create_device` 创建实体。
代理可以根据建议创建实体。
[建议](#entity-suggestions)基于您的项目文件以及您已有的 KNX 实体。
代理也可以根据您安装中的组地址组合配置，或调整建议。
`validate_entity` 检查配置而不创建任何内容。
`create_device` 添加一个新的 Home Assistant {% term device %}，代理可以将实体分配给它，从而将相关的实体分组。
这不是来自您 ETS 项目的 KNX 设备。

`list_entities`、`get_entity_config`、`update_entity`、`delete_entity` 和 `delete_device` 管理您已有的实体。
它们都只适用于在 KNX 面板中配置的实体。
它们无法列出、读取、更改或删除在 YAML 中配置的实体。
`list_entities` 列出您的实体及其使用的组地址。
`get_entity_config` 返回一个实体的配置。
`update_entity` 替换一个实体的配置。
它无法更改实体的类型，例如从开关更改为灯。
`delete_entity` 移除一个实体及其配置。
`delete_device` 移除一个 Home Assistant 设备及其所属的实体，就像在 UI 中移除设备一样。
它无法移除仍有在 YAML 中配置的实体的设备。

由代理创建的实体会显示在 KNX 面板中。
您可以在那里像编辑其他实体一样编辑或删除它们。
这些工具本身不会发送 telegram。
新实体像任何其他具有状态地址的 KNX 实体一样，会从总线请求其状态。

### MCP 客户端的只读访问

当 [Model Context Protocol](/home-assistant/integrations/mcp_server/) 集成中开启了**Read-only**时，其主 URL 只暴露不进行任何更改的工具。
它会排除以下 KNX 工具：

- `read_group_value` 和 `send_group_value_read`，因为它们会向总线发送 telegram
- `send_group_value_write`
- `create_entity` 和 `create_device`
- `update_entity`、`delete_entity` 和 `delete_device`

`/api/mcp/knx` URL 会忽略此选项，并始终暴露所有 KNX 工具。

## 向 KNX 总线暴露实体状态、实体属性或时间

将 Home Assistant 的实体状态和属性暴露给 KNX 总线，以便其他 KNX 设备可以对更改做出反应或读取最新值。您还可以广播当前的时间和日期。

### 提供当前时间

您可以每小时向 KNX 总线广播当前的本地时间、日期或日期与时间的组合。可以在前端的 KNX 面板中或通过 YAML 进行配置。

{% details "Configuration of time exposures via YAML" %}

```yaml
knx:
  expose:
    - type: time
      address: "0/0/1"
```

{% configuration %}
address:
  description: 发送时间信息的 KNX 组地址。其他 KNX 设备可以从此地址读取当前时间。
  type: string
  required: true
type:
  description: 选择 `time`（DPT 10.001）表示仅时间，`date`（DPT 11.001）表示仅日期，或 `datetime`（DPT 19.001）表示日期和时间的组合。
  type: string
  required: true
{% endconfiguration %}

{% enddetails %}

### 实体暴露
将 Home Assistant 实体（entity）暴露出去，以便与 KNX 总线共享其状态或属性。每当值发生变化时，Home Assistant 会自动发送当前值，并响应 KNX 总线上的读取请求。可以在前端的 KNX 面板中或通过 YAML 进行配置。

{% details "Configuration of entity exposures via YAML" %}

```yaml
knx:
  expose:
    - type: binary
      entity_id: binary_sensor.kitchen_window
      address: "0/6/5"
      send_on_init: true

    # state of an entity with default value
    - type: binary
      entity_id: light.office
      address: "0/3/0"
      default: false

    # attribute of an entity with default value
    - type: percent
      entity_id: light.office
      attribute: brightness
      default: 0
      address: "0/3/1"

    # limit updates and send periodically
    - type: temperature
      entity_id: sensor.kitchen_temperature
      address: "0/0/2"
      cooldown:
        minutes: 10
      periodic_send:
        hours: 1

    # value_template examples
    - type: percent
      address: "1/1/1"
      entity_id: cover.office
      attribute: current_position
      value_template: "{{ 100 - value }}"  # invert the value
      cooldown: 2  # seconds
    - type: percent
      address: "2/2/2"
      entity_id: media_player.kitchen
      attribute: volume_level
      value_template: "{{ value * 100 }}"  # convert from 0..1 to percent
```

{% configuration %}
address:
  description: 发送状态更新的 KNX 组地址。其他设备可以从该地址读取值，Home Assistant 会在此响应读取请求。
  type: string
  required: true
type:
  description: 数据类型。对于开/关状态或布尔值使用 `binary`（DPT 1），或使用 [KNX 传感器](#sensor) 中的任意值类型，例如 `temperature`、`humidity`、`percent` 或 `string`。
  type: [string, integer]
  required: true
entity_id:
  description: 要暴露的实体 ID。
  type: string
  required: false
attribute:
  description: 暴露特定的实体属性而不是主状态。例如，使用 `brightness` 来暴露灯光的亮度级别，而不是其开或关的状态。
  type: string
  required: false
default:
  description: 当实体状态不可用或未知，或属性未设置时发送的值。如果省略 `default`，在这些情况下不会发送任何内容，但最后已知的值仍可用于读取请求。
  type: [boolean, string, integer, float]
  default: None
  required: false
value_template:
  description: 一个 Jinja2 模板，用于在发送前转换值。在模板中通过 `value` 访问实体状态或属性值。
  required: false
  default: None
  type: template
cooldown:
  description: 连续发送之间的最短时间（以秒为单位或时间段）。可用于防止值频繁变化时 KNX 总线上的高流量。在冷却期间只发送最新的值。
  type: [time, float]
  required: false
  default: 0
periodic_send:
  description: 自动向 KNX 总线重新发送当前值的时间间隔（以秒为单位或时间段），即使值未发生变化。`0` 表示禁用周期性发送。
  type: [time, float]
  required: false
  default: 0
respond_to_read:
  description: 响应发送到所配置 `address` 的 GroupValueRead 报文。
  required: false
  type: boolean
  default: true
send_on_init:
  description: 将实体暴露所获知的第一个有效值发送到 KNX 总线。
    禁用时，Home Assistant 会在本地初始化第一个有效值而不发送报文。
    该值仍可用于读取响应和 `periodic_send`。后续的值变化会正常发送。
  required: false
  type: boolean
  default: false
{% endconfiguration %}

{% enddetails %}

## 实体平台

### 通用实体配置选项

所有 KNX 实体平台都支持以下通用配置选项。

{% configuration %}
name:
  description: 此实体的初始名称。
    实体创建后，此配置设置将不再使用。
    你可以在 Home Assistant UI 中更改名称。
  required: false
  type: string
default_entity_id:
  description: 设置首选的初始实体 ID，而不是从名称派生。
    例如，`sensor.my_awesome_sensor`。
    如果该实体 ID 已存在，则会在末尾加上数字来创建实体 ID。
    `default_entity_id` 仅在首次添加实体时使用。
    实体创建后，此配置设置将不再使用。
    你可以在 Home Assistant UI 中更改实体 ID。
  required: false
  type: string
unique_id:
  description: 此实体的自定义唯一 ID。默认情况下，唯一 ID 由实体的组地址派生。将其设置为你选择的稳定值，以便即使组地址发生变化，实体也能保持其身份。当你为已存在的实体添加此选项时，其历史记录、区域和其他自定义设置会迁移到新的唯一 ID。再次删除或更改该选项无法恢复之前的身份。该值在同一平台的所有实体中必须唯一。
  required: false
  type: string
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。
  required: false
  type: string
  default: None
device:
  description: 将此实体分配给一个设备。共享相同 `id` 的实体会被归组到一个设备中。
  required: false
  type: map
  keys:
    id:
      description: 设备的标识符。对于要归组到同一设备的每个实体，使用相同的值。值会被规范化，因此 `Living room` 和 `living room` 会解析为同一个设备。要将实体添加到你在 UI 中创建的设备，请改用该设备的标识符。它会按给定的内容原样保留。
      required: true
      type: string
    name:
      description: 为设备显示的名称。省略它以保留你通过其标识符引用的设备的名称。
      required: false
      type: string
      default: None
{% endconfiguration %}

```yaml
# Example configuration.yaml entry fragment for common entity configuration options
knx:
  sensor:
    - name: Awesome sensor
      default_entity_id: "sensor.awesome_entity_id"
      unique_id: "never_change_me_1a2b3c4d"
      entity_category: diagnostic
      device:
        id: my_awesome_device
        name: My awesome device 🌸
      ...
```

分配设备会将实体归组到设备页面上，并按照你在 UI 中创建的实体的命名方式进行命名：设备名称显示在实体名称之前。请给实体一个相对于其设备的名称。例如，在名为 `Kitchen` 的设备上，将实体命名为 `Ceiling light` 而不是 `Kitchen ceiling light`，这样它会显示为 `Kitchen Ceiling light` 而不是 `Kitchen Kitchen ceiling light`。如果省略实体的 `name`，它将仅显示为设备的名称，这对于设备的主实体很有用。

要将 YAML 实体添加到你在 UI 中创建的设备，请将 `id` 设置为该设备的标识符，例如 `knx_vdev_01KDXKXV66XBVCY8KVYSDAV1H5`，并省略 `name`：

```yaml
# Example configuration.yaml entry fragment adding a YAML entity to a UI-created device
knx:
  switch:
    - name: Ceiling light
      address: "1/1/1"
      device:
        id: knx_vdev_01KDXKXV66XBVCY8KVYSDAV1H5
```

你在 UI 中创建的设备有两个不同的值。不要混淆它们：

- **Home Assistant 设备 ID**：一个内部 ID，例如 `1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d`。你只需要用它来查找 KNX 标识符。
- **KNX 设备标识符**：以 `knx_vdev_` 开头的值。这就是你在 `device` 下设置为 `id` 的值。

要查找 KNX 设备标识符：

1. 前往 **设置** > **设备与服务** > **设备** 并打开该设备。Home Assistant 设备 ID 是页面 URL 的最后一部分。
2. 前往 **工具** > **模板** 并渲染以下内容，将 `HA_DEVICE_ID` 替换为该 ID：

   ```text
   {{ device_attr('HA_DEVICE_ID', 'identifiers') }}
   ```

   KNX 设备标识符是返回的以 `knx_vdev_` 开头的值。

### 二进制传感器

KNX 二进制传感器平台允许你监控 [KNX](https://www.knx.org/) 二进制传感器，例如门窗触点、移动探测器或警报器。

{% note %}

二进制传感器是只读实体。要写入 KNX 总线，请配置 [KNX 开关实体](#switch) 或使用 [`knx.send` 动作](/home-assistant/actions/knx.send/)。

{% endnote %}

二进制传感器实体可以在前端的 KNX 面板中或通过 YAML 创建。

{% details "Configuration of KNX binary sensor entities via YAML" %}

```yaml
knx:
  binary_sensor:
    - name: "Sensor 1"
      state_address: "6/0/2"
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
state_address:
  description: 二进制传感器的 KNX 组地址。*DPT 1*
  required: true
  type: [string, list]
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `false` 不会向总线发送 GroupValueRead 报文
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 当 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
  required: false
  type: [boolean, string, integer]
  default: true
device_class:
  description: 设置[设备的类别](/home-assistant/integrations/binary_sensor/#device-class)，改变前端显示的设备状态和图标。
  required: false
  type: string
reset_after:
  description: 在指定的秒数后重置回 "off" 状态。
  required: false
  type: float
invert:
  description: 在处理前反转报文的有效载荷。这会在评估 `context_timeout` 或 `reset_after` 之前应用。
  required: false
  type: boolean
  default: false
ignore_internal_state:
  description: 指定报文是否应忽略内部状态并始终触发 Home Assistant 状态更新。
  required: false
  type: boolean
  default: false
context_timeout:
  description: 多个相同报文有效载荷之间的时间（以秒为单位）将计入一个可用于自动化的内部计数器。此设置定义了第二个报文计入单次状态变化的时间窗口。因此，如果你将其设置为 3.0，你可以有最多 3 秒的时间触发第二次按钮按下，而单次按下则需要 3 秒才能触发 Home Assistant 状态更新。如果设置了此项，`ignore_internal_state` 将在内部被设置为 `true`。最大值为 10.0。
  required: false
  type: float
  default: None
{% endconfiguration %}

{% enddetails %}

#### 自动化示例

假设你已配置了一个名为 `Livingroom Switch` 的二进制传感器，你想在按钮被按下一次时切换一盏灯，在按钮被按下两次时切换另一盏灯。
为此必须配置 `context_timeout`，并且开关必须在每次按下时发送相同的有效载荷（在时间窗口内的 `on` - `on`）。

```yaml
automation:
  - triggers:
      - trigger: numeric_state
        entity_id: binary_sensor.livingroom_switch
        attribute: counter
        above: 0
        below: 2
    actions:
      - action: light.toggle
        entity_id: light.livingroom_ceiling_lamp
  - triggers:
      - trigger: numeric_state
        entity_id: binary_sensor.livingroom_switch
        attribute: counter
        above: 1
        below: 3
    actions:
      - action: light.toggle
        target:
          entity_id:
            - light.livingroom_floor_lamp
```

### 按钮

KNX 按钮平台允许你通过前端或动作发送并发的预定义值。当用户按下按钮时，分配的通用原始有效载荷会被发送到 KNX 总线。

{% tip %}
在 KNX 总线上接收到按钮组地址的报文不会反映在新的按钮状态中。如果你想针对在组地址上接收到的特定有效载荷进行自动化，请使用 `knx.telegram` 触发器。
{% endtip %}

```yaml
# Example configuration.yaml entry
knx:
  button:
    - name: "DPT 1 - True button"
      address: "0/0/1"
    - name: "100% button"
      address: "0/0/2"
      payload: 0xFF
      payload_length: 1
    - name: "Temperature button"
      address: "0/0/3"
      value: 21.5
      type: temperature
```

{% important %}
使用 `type` 时，`value` 为必填，`payload` 无效。
使用 `payload_length` 时，`value` 无效。
{% endimportant %}

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 要发送到的组地址。
  required: true
  type: string
payload:
  description: 要发送的原始有效载荷。
  required: false
  type: integer
  default: 1
payload_length:
  description: 报文中有效载荷数据的长度。对于 DPT 1、2 或 3 使用 `0`。
  required: false
  type: integer
  default: 0
value:
  description: 要发送的值，由 `type` 编码。
  required: false
  type: [integer, float, string]
type:
  description: "[值类型表](/home-assistant/integrations/knx/#value-types)中的一种类型，用于编码所配置的 `value`。"
  required: false
  type: [string, integer]
{% endconfiguration %}

### 空调（Climate）

KNX 空调平台用作 KNX 恒温器和房间控制器的接口。

空调实体可以在前端的 KNX 面板中或通过 YAML 创建。

{% details "Configuration of KNX climate entities via YAML" %}

要在你的安装中使用 KNX 恒温器，请将以下行添加到 {% term "`configuration.yaml`" %} 中顶层的 [KNX 集成](/home-assistant/integrations/knx) 配置键：

```yaml
# Example configuration.yaml entry
knx:
  climate:
    - name: "Kitchen"
      temperature_address: "5/1/1"
      setpoint_shift_address: "5/1/2"
      setpoint_shift_state_address: "5/1/3"
      target_temperature_state_address: "5/1/4"
      operation_mode_address: "5/1/5"
      operation_mode_state_address: "5/1/6"
```

或者，如果你的设备具有专用的防冻/夜间/舒适模式二进制组地址：

```yaml
# Example configuration.yaml entry
knx:
  climate:
    - name: "Kitchen"
      temperature_address: "5/1/1"
      setpoint_shift_address: "5/1/2"
      setpoint_shift_state_address: "5/1/3"
      target_temperature_state_address: "5/1/4"
      operation_mode_frost_protection_address: "5/1/5"
      operation_mode_night_address: "5/1/6"
      operation_mode_comfort_address: "5/1/7"
      operation_mode_state_address: "5/1/8"
```

如果你的设备不支持 setpoint_shift 计算（即，如果你不提供 `setpoint_shift_address` 值），请设置空调设备的 `min_temp` 和 `max_temp` 属性，以避免在前端超出有效温度值的问题。在这种情况下，也请确保将 `target_temperature_address` 添加到配置中：

```yaml
# Example configuration.yaml entry
knx:
  climate:
    - name: "Kitchen"
      temperature_address: "5/1/2"
      target_temperature_address: "5/1/4"
      target_temperature_state_address: "5/1/1"
      operation_mode_frost_protection_address: "5/1/5"
      operation_mode_night_address: "5/1/6"
      operation_mode_comfort_address: "5/1/7"
      operation_mode_state_address: "5/1/8"
      operation_mode_standby_address: "5/1/9"
      min_temp: 7.0
      max_temp: 32.0
```

`setpoint_shift_mode` 允许使用以下两种 DPT：

- DPT6010（用于带缩放因子的 1 字节有符号整数）
- DPT9002（用于 2 字节浮点数）

示例：

```yaml
# Example configuration.yaml entry
knx:
  climate:
    - name: "Kitchen"
      temperature_address: "5/1/1"
      setpoint_shift_address: "5/1/2"
      setpoint_shift_state_address: "5/1/3"
      setpoint_shift_mode: "DPT9002"
      target_temperature_state_address: "5/1/4"
      operation_mode_address: "5/1/5"
      operation_mode_state_address: "5/1/6"
```

如果指定了 `operation_mode_address`，则不需要 `operation_mode_frost_protection_address` / `operation_mode_night_address` / `operation_mode_comfort_address` / `operation_mode_standby_address`。

以下值对 `heat_cool_address` 和 `heat_cool_state_address` 有效：

- `0`（制冷）
- `1`（制热）

你的 KNX 恒温器支持的 HVAC 模式会自动找到。可以通过使用 `controller_modes` 配置变量来覆盖。以下控制器模式值有效：

- `off`
- `auto`
- `heat`
- `cool`
- `fan_only`
- `dehumidification`

你的 KNX 恒温器支持的预设模式会自动找到。可以通过使用 `operation_modes` 配置变量来覆盖。以下操作模式值有效：

- `auto`
- `comfort`
- `standby`
- `economy`
- `building_protection`

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
temperature_address:
  description: 用于从 KNX 总线读取当前房间温度的 KNX 组地址。*DPT 9.001*
  required: true
  type: [string, list]
temperature_step:
  description: 定义 setpoint_shift 每步的步长（以开尔文为单位，即缩放因子）。对于非 setpoint-shift 配置，它用于设置 UI 中温度滑块的步长。
  required: false
  type: float
  default: 0.1
target_temperature_address:
  description: 用于设置目标温度的 KNX 组地址。*DPT 9.001*
  required: false
  type: [string, list]
target_temperature_state_address:
  description: 用于从 KNX 总线读取当前目标温度的 KNX 组地址。*DPT 9.001*
  required: true
  type: [string, list]
setpoint_shift_address:
  description: 用于 setpoint_shift 的 KNX 地址。*根据 setpoint_shift_mode 为 DPT 6.010 或 DPT 9.002*
  required: false
  type: [string, list]
setpoint_shift_state_address:
  description: 用于读取 setpoint_shift 的 KNX 地址。*根据 setpoint_shift_mode 为 DPT 6.010 或 DPT 9.002*
  required: false
  type: [string, list]
setpoint_shift_mode:
  description: 定义所使用的设备内部 DPT。可以是 'DPT6010'、'DPT9002' 或 None。当为 `None` 或省略时，DPT 会根据第一个收到的报文自动分配。
  required: false
  type: string
  default: None
setpoint_shift_min:
  description: 设定值偏移的最小值。
  required: false
  default: -6
  type: float
setpoint_shift_max:
  description: 设定值偏移的最大值。
  required: false
  default: 6
  type: float
active_state_address:
  description: 用于读取当前活动状态的 KNX 地址。`0` 为空闲，`1` 为活动。*DPT 1*
  required: false
  type: [string, list]
command_value_state_address:
  description: 用于读取当前命令值（百分比）的 KNX 地址。如果未设置 `active_state_address`，`0` 会将空调实体设置为空闲。*DPT 5.001*
  required: false
  type: [string, list]
humidity_state_address:
  description: 用于读取当前湿度的 KNX 地址。*DPT 9.007*
  required: false
  type: [string, list]
operation_mode_address:
  description: 用于设置操作模式（auto / building protection / economy / standby / comfort）的 KNX 地址。*DPT 20.102*
  required: false
  type: [string, list]
operation_mode_state_address:
  description: 用于读取操作模式的 KNX 地址。*DPT 20.102*
  required: false
  type: [string, list]
controller_status_address:
  description: 用于 HVAC 控制器状态的 KNX 地址（符合 KNX AN 097/07 rev 3）。
  required: false
  type: [string, list]
controller_status_state_address:
  description: 用于读取 HVAC 控制器状态的 KNX 地址。
  required: false
  type: [string, list]
controller_mode_address:
  description: 用于设置 HVAC 控制器模式的 KNX 地址。*DPT 20.105*
  required: false
  type: [string, list]
controller_mode_state_address:
  description: 用于读取 HVAC 控制模式的 KNX 地址。*DPT 20.105*
  required: false
  type: [string, list]
heat_cool_address:
  description: 用于在制热/制冷模式之间切换的 KNX 地址。*DPT 1.100*
  required: false
  type: [string, list]
heat_cool_state_address:
  description: 用于读取制热/制冷模式的 KNX 地址。*DPT 1.100*
  required: false
  type: [string, list]
operation_mode_frost_protection_address:
  description: 用于开启/关闭防冻/防热模式的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
operation_mode_night_address:
  description: 用于开启/关闭经济模式的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
operation_mode_comfort_address:
  description: 用于开启/关闭舒适模式的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
operation_mode_standby_address:
  description: 用于开启/关闭待机模式的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
operation_modes:
  description: 覆盖支持的操作模式。请提供你的设备支持的 `preset_modes` 值。
  required: false
  type: list
controller_modes:
  description: 覆盖支持的控制器模式。请提供你的设备支持的 `hvac_modes` 值。
  required: false
  type: list
default_controller_mode:
  description: 覆盖默认控制器模式。可以配置任何 Home Assistant `hvac_mode`。例如，对于仅制冷的设备，可以将其设置为 "cool"。
  required: false
  default: "heat"
  type: string
on_off_address:
  description: 用于开启/关闭空调设备的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
on_off_invert:
  description: 开启/关闭空调设备的值被反转。
  required: false
  default: false
  type: boolean
on_off_state_address:
  description: 用于获取空调设备当前状态（开/关）的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
min_temp:
  description: 覆盖最低温度。
  required: false
  type: float
max_temp:
  description: 覆盖最高温度。
  required: false
  type: float
fan_speed_address:
  description: 用于设置风扇百分比或档位的 KNX 组地址。*DPT 5.001* 或 *DPT 5.010*
  required: false
  type: [string, list]
fan_speed_state_address:
  description: 用于获取风扇百分比或档位的 KNX 组地址。*DPT 5.001* 或 *DPT 5.010*
  required: false
  type: [string, list]
fan_max_step:
  description: 风扇的最大档位数。
  required: false
  type: integer
  default: 3
fan_speed_mode:
  description: 风扇速度组地址的数据类型。*DPT 5.001* 使用 `percent`，*DPT 5.010* 使用 `step`。
  required: false
  type: string
  default: percent
fan_zero_mode:
  description: 零速时的风扇模式，可以是 `off` 或 `auto`。这会影响 UI 中显示的风扇模式。
  required: false
  type: string
  default: "off"
swing_address:
  description: 用于开启/关闭（垂直）摆风的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
swing_state_address:
  description: 用于获取（垂直）摆风当前状态（开/关）的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
swing_horizontal_address:
  description: 用于开启/关闭水平摆风的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
swing_horizontal_state_address:
  description: 用于获取水平摆风当前状态（开/关）的 KNX 地址。*DPT 1*
  required: false
  type: [string, list]
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 当 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
    - 此平台不支持 `false`。如果你不想从总线读取值，请不要配置状态地址。
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}
{% enddetails %}

### 窗帘（Cover）

KNX 窗帘平台用作 KNX 窗帘的接口。窗帘的中间位置在移动时每秒根据配置的 `travelling_time_down` 和 `travelling_time_up` 值计算一次。从 KNX 总线接收到的位置优先于计算出的位置。

{% note %}
与大多数 KNX 设备不同，Home Assistant 在窗帘方面将 0% 定义为关闭，100% 定义为完全打开。相应的数值反转由 KNX 集成在内部完成。

默认情况下，Home Assistant 会按照 KNX 命名法通过向 `DOWN` 方向移动来`关闭`窗帘，通过向 `UP` 方向移动来`打开`窗帘。
{% endnote %}

窗帘实体在 Home Assistant 重启后会恢复其最后已知的位置和倾斜角度。配置了 `position_state_address` 或 `angle_state_address` 的窗帘会根据其状态更新器配置从 KNX 总线请求其当前状态。

恢复的位置在窗帘从 KNX 总线接收到位置或被移动之前，会被报告为假定状态。

窗帘实体可以在前端的 KNX 面板中或通过 YAML 创建。

{% details "通过 YAML 配置 KNX 窗帘实体" %}

要在您的安装中使用 KNX 窗帘，请将以下行添加到 {% term "`configuration.yaml`" %} 中顶层的 [KNX 集成](/home-assistant/integrations/knx) 配置键：

```yaml
# Example configuration.yaml entry
knx:
  cover:
    - name: "Kitchen shutter"
      move_long_address: "3/0/0"
      stop_address: "3/0/4"
      position_address: "3/0/3"
      position_state_address: "3/0/2"
      travelling_time_down: 51
      travelling_time_up: 61
    - name: "Bedroom blinds"
      move_long_address: "3/1/1"
      move_short_address: "3/1/4"
      position_address: "3/1/3"
      position_state_address: "3/1/2"
      angle_address: "3/1/5"
      angle_state_address: "3/1/6"
      travelling_time_down: 40
      travelling_time_up: 40
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
move_long_address:
  description: 用于将窗帘完全向上或向下移动的 KNX 组地址。*DPT 1*
  required: false
  type: [string, list]
move_short_address:
  description: 用于逐步向上或向下移动窗帘的 KNX 组地址。某些窗帘也用它来停止窗帘。由于架构通常不支持逐步移动窗帘位置，逐步移动在 Home Assistant 中仅映射到倾斜角度功能。如果不支持倾斜角度，建议使用 `stop_address`。*DPT 1*
  required: false
  type: [string, list]
stop_address:
  description: 用于停止窗帘当前移动的 KNX 组地址。*DPT 1*
  required: false
  type: [string, list]
position_address:
  description: 用于将窗帘移动到指定位置的 KNX 组地址。*DPT 5.001*
  required: false
  type: [string, list]
position_state_address:
  description: 用于请求窗帘当前位置的单独 KNX 组地址。*DPT 5.001*
  required: false
  type: [string, list]
angle_address:
  description: 用于将窗帘倾斜到指定角度的 KNX 组地址。*DPT 5.001*
  required: false
  type: [string, list]
angle_state_address:
  description: 用于请求窗帘当前倾斜角度的单独 KNX 组地址。*DPT 5.001*
  required: false
  type: [string, list]
travelling_time_down:
  description: 窗帘向下移动所需的时间（秒）。用于计算窗帘移动过程中的中间位置。
  required: false
  default: 25
  type: integer
travelling_time_up:
  description: 窗帘向上移动所需的时间（秒）。用于计算窗帘移动过程中的中间位置。
  required: false
  default: 25
  type: integer
invert_updown:
  description: 将此设置为 `true` 以反转与 KNX 执行器之间收发的上/下命令。默认将 `UP`（0）视为打开窗帘，将 `DOWN`（1）视为关闭窗帘。
  required: false
  default: false
  type: boolean
invert_position:
  description: 如果您的执行器在 KNX 中将完全向下的位置报告为 0%，请将此设置为 `true`。
  required: false
  default: false
  type: boolean
invert_angle:
  description: 如果您的执行器在 KNX 中将完全关闭的倾斜角度报告为 0%，请将此设置为 `true`。
  required: false
  default: false
  type: boolean
device_class:
  description: 设置[设备的类别](/home-assistant/integrations/cover/#device-class)，改变前端显示的设备状态和图标。
  required: false
  type: string
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 在 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
    - `false` 此平台不支持。如果不想从总线读取值，请不要配置状态地址。
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### 日期（Date）

KNX 日期平台允许您向 KNX 总线发送日期值，并根据接收到的报文更新其状态。它还可以选择响应来自 KNX 总线的读取请求。

日期实体在 Home Assistant 重启后会恢复其最后已知状态。配置了 `state_address` 的日期会根据其状态更新器配置从 KNX 总线请求其当前状态。

{% note %}
DPT 11.001 涵盖 1990 至 2089 的范围。不允许超出此范围的年份值。
{% endnote %}

日期实体可以在前端的 KNX 面板中或通过 YAML 创建。

{% details "通过 YAML 配置 KNX 日期实体" %}

```yaml
# Example configuration.yaml entry
knx:
  date:
    - name: "Date"
      address: "0/0/2"
      state_address: "0/0/2"
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 新值将发送到的组地址。*DPT 11.001*
  required: true
  type: [string, list]
state_address:
  description: 用于从 KNX 总线获取状态的组地址。*DPT 11.001*
  required: false
  type: [string, list]
respond_to_read:
  description: 如果为 `true`，实体将响应在配置的 `address` 上收到的 GroupValueRead 报文，向同一 `address` 发送 GroupValueResponse。这通常在 Home Assistant 充当 KNX 总线的状态提供者时使用。在这种情况下，仅配置 `address`，而不设置 `state_address`。对被动地址或状态地址的读取请求不会触发响应。
  required: false
  type: boolean
  default: false
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `false` 不会向总线发送 GroupValueRead 报文
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 在 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### 日期时间（DateTime）

KNX 日期时间平台允许您向 KNX 总线发送日期时间值，并根据接收到的报文更新其状态。它还可以选择响应来自 KNX 总线的读取请求。

DateTime 实体在 Home Assistant 重启后会恢复其最后已知状态。配置了 `state_address` 的 DateTime 会根据其状态更新器配置从 KNX 总线请求其当前状态。

{% note %}
由于 DPT 19.001 不提供时区信息，因此使用系统时区。
超出 1900 至 2155 范围的年份值无效。
{% endnote %}

日期时间实体可以在前端的 KNX 面板中或通过 YAML 创建。

{% details "通过 YAML 配置 KNX 日期时间实体" %}

```yaml
# Example configuration.yaml entry
knx:
  datetime:
    - name: "DateTime"
      address: "0/0/3"
      state_address: "0/0/4"
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 新值将发送到的组地址。*DPT 19.001*
  required: true
  type: [string, list]
state_address:
  description: 用于从 KNX 总线获取状态的组地址。*DPT 19.001*
  required: false
  type: [string, list]
respond_to_read:
  description: 如果为 `true`，实体将响应在配置的 `address` 上收到的 GroupValueRead 报文，向同一 `address` 发送 GroupValueResponse。这通常在 Home Assistant 充当 KNX 总线的状态提供者时使用。在这种情况下，仅配置 `address`，而不设置 `state_address`。对被动地址或状态地址的读取请求不会触发响应。
  required: false
  type: boolean
  default: false
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `false` 不会向总线发送 GroupValueRead 报文
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 在 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### 风扇（Fan）

KNX 风扇集成用于控制 KNX 风扇。支持以下控制类型：

- 百分比控制：直接设置 0-100% 百分比的风扇。
- 步进控制：具有固定步数可设置的风扇。集成会自动将百分比转换为步数。`max_step` 属性设置为风扇的步数，不包括 `off` 步。例如：一个风扇支持 0 到 3 的步数。要使用此风扇，`max_step` 属性必须设置为 `3`。集成在向 KNX 发送数据时会将百分比 `66 %` 转换为步数 `2`。

风扇实体可以在前端的 KNX 面板中或通过 YAML 创建。

{% details "通过 YAML 配置 KNX 风扇实体" %}

要在您的安装中使用 KNX 风扇，请将以下行添加到 {% term "`configuration.yaml`" %} 中顶层的 [KNX 集成](/home-assistant/integrations/knx) 配置键：

```yaml
# Example configuration.yaml entry
knx:
  fan:
    - name: "Ceiling fan"
      address: "9/0/1"
      state_address: "9/0/2"
```

{% note %}
必须提供 `address` 或 `switch_address` 中的至少一个。如果仅设置 `address`，Home Assistant 也会使用此地址来开关风扇，发送 0 以关闭风扇。
{% endnote %}

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 用于设置风扇百分比或步数的 KNX 组地址。*DPT 5.001* 或 *DPT 5.010*
  required: false
  type: [string, list]
state_address:
  description: 用于获取风扇百分比或步数的 KNX 组地址。*DPT 5.001* 或 *DPT 5.010*
  required: false
  type: [string, list]
switch_address:
  description: 用于开关风扇的 KNX 组地址。*DPT 1*
  required: false
  type: [string, list]
switch_state_address:
  description: 用于获取风扇开/关状态的 KNX 组地址。*DPT 1*
  required: false
  type: [string, list]
oscillation_address:
  description: 用于开关风扇摆动的 KNX 组地址。*DPT 1*
  required: false
  type: [string, list]
oscillation_state_address:
  description: 用于获取风扇摆动状态的 KNX 组地址。*DPT 1*
  required: false
  type: [string, list]
max_step:
  description: 步进控制风扇的最大步数。如果设置，集成会自动将百分比转换为步数。
  required: false
  type: integer
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `false` 不会向总线发送 GroupValueRead 报文
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 在 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### 灯（Light）

KNX 灯集成用作控制照明应用 KNX 执行器的接口，例如：

- 开关执行器
- 调光执行器
- LED 控制器
- DALI 网关

灯实体可以在前端的 KNX 面板中或通过 YAML 创建。

{% details "通过 YAML 配置 KNX 灯实体" %}

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 用于开关灯的 KNX 组地址。*DPT 1.001*
  required: true
  type: [string, list]
state_address:
  description: 用于获取灯开关状态的 KNX 组地址。*DPT 1.001*
  required: false
  type: [string, list]
brightness_address:
  description: 用于以百分比设置灯亮度的 KNX 组地址（绝对调光）。*DPT 5.001*
  required: false
  type: [string, list]
brightness_state_address:
  description: 用于以百分比获取灯亮度的 KNX 组地址。*DPT 5.001*
  required: false
  type: [string, list]
color_address:
  description: 用于设置灯 RGB 颜色的 KNX 组地址。*DPT 232.600*
  required: false
  type: [string, list]
color_state_address:
  description: 用于获取灯 RGB 颜色的 KNX 组地址。*DPT 232.600*
  required: false
  type: [string, list]
rgbw_address:
  description: 用于设置灯 RGBW 颜色的 KNX 组地址。*DPT 251.600*
  required: false
  type: [string, list]
rgbw_state_address:
  description: 用于获取灯 RGBW 颜色的 KNX 组地址。*DPT 251.600*
  required: false
  type: [string, list]
hue_address:
  description: 用于以度数设置灯颜色色调的 KNX 组地址。*DPT 5.003*
  required: false
  type: [string, list]
hue_state_address:
  description: 用于以度数获取灯颜色色调的 KNX 组地址。*DPT 5.003*
  required: false
  type: [string, list]
saturation_address:
  description: 用于以百分比设置灯颜色饱和度的 KNX 组地址。*DPT 5.001*
  required: false
  type: [string, list]
saturation_state_address:
  description: 用于以百分比获取灯颜色饱和度的 KNX 组地址。*DPT 5.001*
  required: false
  type: [string, list]
xyy_address:
  description: 用于设置灯 xyY 颜色的 KNX 组地址。*DPT 242.600*
  required: false
  type: [string, list]
xyy_state_address:
  description: 用于获取灯 xyY 颜色的 KNX 组地址。*DPT 242.600*
  required: false
  type: [string, list]
individual_colors:
  description: 当执行器仅支持各颜色的单独组地址时使用。使用 `individual_colors` 时可以省略根 `address` 键。
  required: false
  type: map
  keys:
    red:
      description: 红色分量的组地址。
      type: map
      required: true
      keys:
        address:
          description: 用于开关红色分量的 KNX 组地址。*DPT 1.001*
          type: [string, list]
          required: false
        state_address:
          description: 红色分量状态的 KNX 组地址。*DPT 1.001*
          type: [string, list]
          required: false
        brightness_address:
          description: 用于设置红色分量亮度的 KNX 组地址。*DPT 5.001*
          type: [string, list]
          required: true
        brightness_state_address:
          description: 红色分量当前亮度的 KNX 组地址。*DPT 5.001*
          type: [string, list]
          required: false
    green:
      description: 绿色分量的组地址。可用键与上面的红色分量相同。
      type: map
      required: true
    blue:
      description: 蓝色分量的组地址。可用键与上面的红色分量相同。
      type: map
      required: true
    white:
      description: 白色分量的组地址。可用键与上面的红色分量相同。
      type: map
      required: false
color_temperature_address:
  description: 用于设置灯色温的 KNX 组地址。*DPT 5.001、7.600 或 9，取决于 color_temperature_mode*
  required: false
  type: [string, list]
color_temperature_state_address:
  description: 用于获取灯色温的 KNX 组地址。*DPT 5.001、7.600 或 9，取决于 color_temperature_mode*
  required: false
  type: [string, list]
color_temperature_mode:
  description: |
    色温组地址的数据类型：

    - `absolute` 表示以开尔文为单位的色温（2 字节无符号整数）。*color_temperature_address -> DPT 7.600*。
    - `absolute_float` 表示以 2 字节浮点数表示的色温。*color_temperature_address -> DPT 9*。
    - `relative` 表示以冷白百分比表示的色温（0% 最暖；100% 最冷）。*color_temperature_address -> DPT 5.001*
  required: false
  type: string
  default: absolute
min_kelvin:
  description: 以开尔文为单位的最暖可能色温。与 `color_temperature_address` 结合使用。
  required: false
  type: integer
  default: 2700
max_kelvin:
  description: 以开尔文为单位的最冷可能色温。与 `color_temperature_address` 结合使用。
  required: false
  type: integer
  default: 6000
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 在 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
    - `false` 此平台不支持。如果不想从总线读取值，请不要配置状态地址。
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

许多 KNX 设备可以在内部改变其状态而无需向 KNX 总线上的开关地址发送消息，例如，如果您在某个通道上配置了场景或定时器。可选的 `state_address` 可用于将这些状态变化告知 Home Assistant。如果在总线上看到发送到给定 `state_address` 的 KNX 消息（在大多数情况下来自灯执行器），它将覆盖该对象的状态。

对于仅由单个组地址控制且没有专用状态组对象的开关/灯执行器，如果该地址可从总线读取，您可以将 `state_address` 设置为与 `address` 相同的值。

#### YAML 配置示例

```yaml
knx:
  light:
    # dimmable light
    # color mode: brightness
    - name: "Dimmable light"
      address: "1/0/9"
      state_address: "1/1/9"
      brightness_address: "1/2/9"
      brightness_state_address: "1/3/9"
    # XYY light
    # color mode: xy
    - name: "XYY light"
      address: "1/0/9"
      state_address: "1/1/9"
      brightness_address: "1/2/9"  # optional - if not set brightness will be sent over the xyy data point
      brightness_state_address: "1/3/9"
      xyy_address: "1/4/9"
      xyy_state_address: "1/5/9"
    # HS light
    # color mode: hs
    - name: "HS light"
      address: "1/0/9"
      state_address: "1/1/9"
      brightness_address: "1/2/9"  # required for HS
      brightness_state_address: "1/3/9"
      hue_address: "1/4/8"
      hue_state_address: "1/5/8"  # required for HS
      saturation_address: "1/4/9"
      saturation_state_address: "1/5/9"  # required for HS
    # RGB light
    # color mode: rgb
    - name: "RGB light"
      address: "1/0/9"
      state_address: "1/1/9"
      brightness_address: "1/2/9"  # optional for RGB lights
      brightness_state_address: "1/3/9"
      color_address: "1/4/9"
      color_state_address: "1/5/9"
    # RGBW light
    # color mode: rgbw
    - name: "RGBW light"
      address: "0/4/83"
      state_address: "0/4/84"
      brightness_address: "0/4/85"  # optional for RGBW lights
      brightness_state_address: "0/4/86"
      rgbw_address: "0/4/87"
      rgbw_state_address: "0/4/88"
    # RGB(W) individual object light
    # color mode: rgb / rgbw
    - name: "RGBW individual light"
      address: "1/0/9"  # optional for individual color lights
      individual_colors:
        red:
          brightness_address: "0/4/61"
          brightness_state_address: "0/5/61"
        green:
          brightness_address: "0/4/62"
          brightness_state_address: "0/5/62"
        blue:
          brightness_address: "0/4/63"
          brightness_state_address: "0/5/63"
        white:
          brightness_address: "0/4/64"
          brightness_state_address: "0/5/64"
    # tunable white light
    # color mode: color_temp
    - name: "TW light"
      address: "1/0/21"
      state_address: "1/1/21"
      brightness_address: "1/2/21"
      brightness_state_address: "1/3/21"
      color_temperature_address: "1/4/21"
      color_temperature_state_address: "1/5/21"
      color_temperature_mode: absolute
      min_kelvin: 2550
      max_kelvin: 6200
    # actuator without dedicated state group object
    # color mode: onoff
    - name: "Simple light"
      address: "1/0/5"
      state_address: "1/0/5"
```

{% enddetails %}

### 通知（Notify）
KNX 通知（notify）平台允许您以 DPT16 字符串的形式向 [KNX](https://www.knx.org/) 设备发送通知。

通知实体可以在前端的 KNX 面板中创建，也可以通过 YAML 创建。

{% details "通过 YAML 配置 KNX 通知实体" %}

```yaml
knx:
  notify:
    - name: "Alarm"
      address: "5/1/10"
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 通知将发送到的 KNX 组地址。*DPT 16*
  required: true
  type: [string, list]
type:
  description: 表示文本值的 DPT 标识符（"string" 或 "latin_1" - 参见 [KNX 传感器](#sensor)），用于对通知进行编码。
  required: false
  default: "latin_1"
  type: string
{% endconfiguration %}

{% enddetails %}

#### 动作示例

```yaml
action: notify.send_message
data:
  message: "Hello from HA!"
  entity_id: notify.alarm
```

### 数字（Number）

KNX 数字（number）平台允许您向 KNX 总线发送通用数值，并根据接收到的报文更新其状态。它还可以选择响应来自 KNX 总线的读取请求。

在 Home Assistant 重启后，数字实体会恢复其最后已知的状态。配置了 `state_address` 的数字会从 KNX 总线请求其当前状态。

数字实体可以在前端的 KNX 面板中创建，也可以通过 YAML 创建。

{% details "通过 YAML 配置 KNX 数字实体" %}

```yaml
# Example configuration.yaml entry
knx:
  number:
    - name: "Duration"
      address: "0/0/1"
      type: time_period_sec
    - name: "Volume"
      address: "0/0/2"
      state_address: "0/0/3"
      type: percent
    - name: "Temperature threshold"
      address: "0/0/4"
      respond_to_read: true
      type: temperature
      min: 20
      max: 24.5
      step: 0.1
      mode: slider
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 新值将发送到的组地址。
  required: true
  type: [string, list]
state_address:
  description: 用于从 KNX 总线获取状态的组地址。
  required: false
  type: [string, list]
type:
  description: 任何表示数值的受支持的 [KNX 传感器](#sensor)类型（例如 "percent" 或 "temperature"）。
  required: true
  type: [string, integer]
respond_to_read:
  description: 如果为 `true`，实体将响应在配置的 `address` 上收到的 GroupValueRead 报文，向同一 `address` 发送 GroupValueResponse。这通常用于 Home Assistant 作为 KNX 总线的状态提供者的情况。在这种情况下，只配置 `address`，不设置 `state_address`。对被动地址或状态地址的读取请求不会触发响应。
  required: false
  type: boolean
  default: false
min:
  description: 可发送的最小值。默认为 `type` 对应 DPT 的最小值。
  required: false
  type: float
max:
  description: 可发送的最大值。默认为 `type` 对应 DPT 的最大值。
  required: false
  type: float
step:
  description: 步进值。默认为 KNX 规范中为该 DPT 定义的步长。
  required: false
  type: float
mode:
  description: 指定 UI 中使用的模式。有效值为 `auto`、`box` 或 `slider`。
  required: false
  type: string
  default: auto
device_class:
  description: 覆盖 DPT 的默认[设备类别](/home-assistant/integrations/number#device-class)，从而改变前端显示的设备状态和图标。
  required: false
  type: string
unit_of_measurement:
  description: 覆盖 DPT 的默认原生计量单位。该单位必须是[所选设备类别列出的单位](/home-assistant/integrations/number/#list-of-available-device-classes)之一。
  required: false
  type: string
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 当 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
    - 此平台不支持 `false`。如果不希望从总线读取值，请不要配置状态地址。
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### 场景（Scene）

KNX 场景平台允许您激活 KNX 场景，并在 KNX 总线上收到相应场景编号时更新场景实体。

要将执行器的当前状态存储到 KNX 场景中，请使用 [`knx.save_scene` 动作](/home-assistant/actions/knx.save_scene/)。

场景实体可以在前端的 KNX 面板中创建，也可以通过 YAML 创建。

{% details "通过 YAML 配置 KNX 场景实体" %}

```yaml
# Example configuration.yaml entry
knx:
  scene:
    - name: "Romantic"
      address: 8/8/8
      scene_number: 23
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 场景的 KNX 组地址。*DPT 17.001 或 DPT 18.001*
  required: true
  type: [string, list]
scene_number:
  description: 要激活的 KNX 场景编号（范围 1..64）。
  required: true
  type: integer
{% endconfiguration %}

{% enddetails %}

### 选择（Select）

KNX 选择（select）平台允许用户定义一个可通过前端选择的值列表，并可在自动化的条件中使用。当用户选择新项目时，分配的通用原始负载会被发送到 KNX 总线。接收到的报文会更新选择实体的状态。它还可以选择响应来自 KNX 总线的读取请求。

在 Home Assistant 重启后，选择实体会恢复其最后已知的状态。配置了 `state_address` 的选择项会根据其状态更新器配置从 KNX 总线请求其当前状态。

```yaml
# Example configuration.yaml entry
knx:
  select:
    - name: "DPT 2 selector"
      address: "0/0/1"
      payload_length: 0
      options:
        - option: "No control"
          payload: 0
        - option: "Control On"
          payload: 0b10
        - option: "Control Off"
          payload: 0b11
    - name: "DHWMode"
      address: "0/0/2"
      state_address: "0/0/3"
      payload_length: 1
      options:
        - option: "Auto"
          payload: 0
        - option: "LegioProtect"
          payload: 1
        - option: "Normal"
          payload: 2
        - option: "Reduced"
          payload: 3
        - option: "Off/FrostProtect"
          payload: 4
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 新值将发送到的组地址。
  required: true
  type: [string, list]
state_address:
  description: 用于从 KNX 总线获取状态的组地址。
  required: false
  type: [string, list]
payload_length:
  description: DPT 预期的负载长度。DPT 1、2 或 3 请使用 `0`。
  required: true
  type: integer
options:
  description: 可供选择的选项列表。每个 `option` 和 `payload` 必须唯一。
  type: list
  required: true
  keys:
    option:
      description: 用于触发所分配 `payload` 的选项名称。
      required: true
      type: string
    payload:
      description: 分配给 `option` 的原始负载。
      required: true
      type: integer
respond_to_read:
  description: 如果为 `true`，实体将响应在配置的 `address` 上收到的 GroupValueRead 报文，向同一 `address` 发送 GroupValueResponse。这通常用于 Home Assistant 作为 KNX 总线的状态提供者的情况。在这种情况下，只配置 `address`，不设置 `state_address`。对被动地址或状态地址的读取请求不会触发响应。
  required: false
  type: boolean
  default: false
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `false` 不会向总线发送 GroupValueRead 报文
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 当 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

### 传感器（Sensor）

KNX 传感器平台允许您监控 [KNX](https://www.knx.org/) 传感器。

{% note %}

传感器是只读实体。要写入 KNX 总线，请配置 [KNX 数字实体](#number)或使用 [`knx.send` 动作](/home-assistant/actions/knx.send/)。

{% endnote %}

传感器实体可以在前端的 KNX 面板中创建，也可以通过 YAML 创建。

{% details "通过 YAML 配置 KNX 传感器实体" %}

```yaml
# Example configuration.yaml entry
knx:
  sensor:
    - name: "Heating Valve 1"
      state_address: "2/0/0"
      type: percent
```

要每 30 分钟主动从总线读取一次传感器数据，您可以在 {% term "`configuration.yaml`" %} 中添加以下行：

```yaml
# Example configuration.yaml entry
knx:
  sensor:
    - name: "Heating Valve 1"
      state_address: "2/0/0"
      type: percent
      sync_state: every 30
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
state_address:
  description: 传感器的 KNX 组地址。
  required: true
  type: [string, list]
type:
  description: 必须定义下方[值类型表](/home-assistant/integrations/knx/#value-types)中的一种类型。组地址的 DPT 应与预期的 KNX DPT 匹配，以便正确解析。
  required: true
  type: [string, integer]
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `false` 不会向总线发送 GroupValueRead 报文
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 当 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
  required: false
  type: [boolean, string, integer]
  default: true
always_callback:
  description: 定义与先前收到的报文负载相同的报文是否应在 Home Assistant 中触发状态更新。
  required: false
  type: boolean
  default: false
state_class:
  description: 覆盖 DPT 的默认 [state_class](/home-assistant/integrations/sensor/#state-class)。
  required: false
  type: string
device_class:
  description: 覆盖 DPT 的默认[设备类别](/home-assistant/integrations/sensor#device-class)，从而改变前端显示的设备状态和图标。
  required: false
  type: string
unit_of_measurement:
  description: 覆盖 DPT 的默认原生计量单位。该单位必须是[所选设备类别列出的单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。
  required: false
  type: string
{% endconfiguration %}

### 更多示例

```yaml
# Example configuration.yaml entry
knx:
  sensor:
    - name: "Heating Valve 1"
      state_address: "2/0/0"
      sync_state: init
      type: percent
    - name: "Kitchen Temperature"
      state_address: "6/2/1"
      sync_state: every 60
      type: temperature
      state_class: measurement
```

{% enddetails %}

### 开关（Switch）

KNX 开关平台用作开关执行器的接口。

开关实体可以在前端的 KNX 面板中创建，也可以通过 YAML 创建。

在 Home Assistant 重启后，开关会恢复其最后已知的状态。配置了 `state_address` 的开关会根据其状态更新器配置从 KNX 总线请求其当前状态。在总线响应或状态恢复之前，如果不存在先前状态，则状态为未知。

{% details "通过 YAML 配置 KNX 开关实体" %}

```yaml
knx:
  switch:
    - name: "Kitchen coffee maker"
      address: "1/1/6"
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 用于打开/关闭开关的 KNX 组地址。*DPT 1*
  required: true
  type: [string, list]
state_address:
  description: 用于获取开关状态的独立 KNX 组地址。*DPT 1*
  required: false
  type: [string, list]
invert:
  description: 在处理或发送之前反转报文的负载。
  required: false
  type: boolean
  default: false
respond_to_read:
  description: 如果为 `true`，实体将响应在配置的 `address` 上收到的 GroupValueRead 报文，向同一 `address` 发送 GroupValueResponse。这通常用于 Home Assistant 作为 KNX 总线的状态提供者的情况。在这种情况下，只配置 `address`，不设置 `state_address`。对被动地址或状态地址的读取请求不会触发响应。
  required: false
  type: boolean
  default: false
device_class:
  description: 设置[设备类别](/home-assistant/integrations/switch/#device-class)，从而改变前端显示的设备状态和图标。
  required: false
  type: string
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 当 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
    - 此平台不支持 `false`。如果不希望从总线读取值，请不要配置状态地址。
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

可选的 `state_address` 可用于向 Home Assistant 通报并非由发送到 `address` 的报文触发的状态变化，例如，如果您在某个通道上配置了定时器。如果在总线上看到发送到给定状态地址的 KNX 消息，这将覆盖开关对象的状态。

{% enddetails %}

### 文本（Text）

KNX 文本平台允许您向 KNX 总线发送文本值，并根据接收到的报文更新其状态。它还可以选择响应来自 KNX 总线的读取请求。

在 Home Assistant 重启后，文本实体会恢复其最后已知的状态。配置了 `state_address` 的文本会从 KNX 总线请求其当前状态。

文本实体可以在前端的 KNX 面板中创建，也可以通过 YAML 创建。

{% details "通过 YAML 配置 KNX 文本实体" %}

```yaml
# Example configuration.yaml entry
knx:
  text:
    - name: "Info"
      address: "0/0/1"
    - name: "ASCII Info"
      address: "0/0/2"
      state_address: "0/0/3"
      type: string
    - name: "Greeting"
      address: "0/0/4"
      respond_to_read: true
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 新值将发送到的组地址。
  required: true
  type: [string, list]
state_address:
  description: 用于从 KNX 总线获取状态的组地址。
  required: false
  type: [string, list]
type:
  description: DPT 16.001 使用 `latin_1`，DPT 16.000（ASCII）使用 `string`。
  required: false
  type: [string, integer]
  default: latin_1
respond_to_read:
  description: 如果为 `true`，实体将响应在配置的 `address` 上收到的 GroupValueRead 报文，向同一 `address` 发送 GroupValueResponse。这通常用于 Home Assistant 作为 KNX 总线的状态提供者的情况。在这种情况下，只配置 `address`，不设置 `state_address`。对被动地址或状态地址的读取请求不会触发响应。
  required: false
  type: boolean
  default: false
mode:
  description: 指定 UI 中使用的模式。有效值为 `text` 或 `password`。
  required: false
  type: string
  default: text
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `every <minutes>` 每 \<minutes\> 定期更新
    - `expire <minutes>` 当 \<minutes\> 内未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
    - 此平台不支持 `false`。如果不希望从总线读取值，请不要配置状态地址。
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### 时间（Time）
KNX 时间平台允许您向 KNX 总线发送时间值，并根据接收到的报文更新其状态。它还可以选择响应来自 KNX 总线的读取请求。

时间实体在 Home Assistant 重启后会恢复其最后已知的状态。配置了 `state_address` 的时间实体会根据其状态更新器配置从 KNX 总线请求其当前状态。

{% note %}
时间报文中的 `day` 字段将始终设置为 0（`no day`）。
{% endnote %}

时间实体可以在前端的 KNX 面板中创建，也可以通过 YAML 创建。

{% details "通过 YAML 配置 KNX 时间实体" %}

```yaml
# Example configuration.yaml entry
knx:
  time:
    - name: "Time"
      address: "0/0/2"
      state_address: "0/0/2"
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address:
  description: 新值将发送到的组地址。*DPT 10.001*
  required: true
  type: [string, list]
state_address:
  description: 用于从 KNX 总线获取状态的组地址。*DPT 10.001*
  required: false
  type: [string, list]
respond_to_read:
  description: 如果为 `true`，实体将响应在配置的 `address` 上收到的 GroupValueRead 报文，向同一 `address` 发送 GroupValueResponse。这通常在 Home Assistant 作为 KNX 总线的状态提供者时使用。在这种情况下，只配置 `address`，而不设置 `state_address`。对被动地址或状态地址的读取请求不会触发响应。
  required: false
  type: boolean
  default: false
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `false` 不会向总线发送 GroupValueRead 报文
    - `every <minutes>` 每隔 \<minutes\> 定期更新
    - `expire <minutes>` 当超过 \<minutes\> 未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

### 天气

KNX 天气平台用作 KNX 气象站的接口。

天气实体可以在前端的 KNX 面板中创建，也可以通过 YAML 创建。

{% details "通过 YAML 配置 KNX 天气实体" %}

要在您的安装中使用 KNX 气象站，请将以下行添加到 {% term "`configuration.yaml`" %} 中的顶层 [KNX 集成](/home-assistant/integrations/knx) 配置键中：

```yaml
# Example configuration.yaml entry
knx:
  weather:
    - name: "Home"
      address_temperature: "7/0/0"
      address_brightness_south: "7/0/1"
      address_brightness_west: "7/0/2"
      address_brightness_east: "7/0/3"
      address_brightness_north: "7/0/11"
      address_wind_speed: "7/0/4"
      address_rain_alarm: "7/0/5"
      address_frost_alarm: "7/0/6"
      address_wind_alarm: "7/0/7"
      address_day_night: "7/0/8"
      address_air_pressure: "7/0/9"
      address_humidity: "7/0/10"
      sync_state: true
```

另请参阅[通用实体配置选项](#common-entity-configuration-options)。

{% configuration %}
address_temperature:
  description: 用于从 KNX 总线读取当前室外温度的 KNX 组地址。*DPT 9.001*
  required: true
  type: [string, list]
address_brightness_south:
  description: 用于从 KNX 总线读取朝南方向当前亮度的 KNX 组地址。*DPT 9.004*
  required: false
  type: [string, list]
address_brightness_west:
  description: 用于从 KNX 总线读取朝西方向当前亮度的 KNX 组地址。*DPT 9.004*
  required: false
  type: [string, list]
address_brightness_east:
  description: 用于从 KNX 总线读取朝东方向当前亮度的 KNX 组地址。*DPT 9.004*
  required: false
  type: [string, list]
address_brightness_north:
  description: 用于从 KNX 总线读取朝北方向当前亮度的 KNX 组地址。*DPT 9.004*
  required: false
  type: [string, list]
address_wind_bearing:
  description: 用于从 KNX 总线读取当前风向的 KNX 组地址。*DPT 5.003*
  required: false
  type: [string, list]
address_wind_speed:
  description: 用于从 KNX 总线读取当前风速的 KNX 组地址。*DPT 9.005*
  required: false
  type: [string, list]
address_rain_alarm:
  description: 用于从 KNX 总线读取下雨报警开/关状态的 KNX 组地址。
  required: false
  type: [string, list]
address_frost_alarm:
  description: 用于从 KNX 总线读取结霜报警开/关状态的 KNX 组地址。
  required: false
  type: [string, list]
address_wind_alarm:
  description: 用于从 KNX 总线读取大风报警开/关状态的 KNX 组地址。
  required: false
  type: [string, list]
address_day_night:
  description: 用于从 KNX 总线读取白天/夜晚状态的 KNX 组地址。
  required: false
  type: [string, list]
address_air_pressure:
  description: 用于读取当前气压的 KNX 地址。*DPT 9.006 或 14.058*
  required: false
  type: [string, list]
address_humidity:
  description: 用于读取当前湿度的 KNX 地址。*DPT 9.007*
  required: false
  type: [string, list]
sync_state:
  description: >
    主动从总线读取值。最大时间间隔（`<minutes>`）为 1440。以下值有效：
    - `true` 等同于 "expire 60"（默认）
    - `false` 不会向总线发送 GroupValueRead 报文
    - `every <minutes>` 每隔 \<minutes\> 定期更新
    - `expire <minutes>` 当超过 \<minutes\> 未收到报文时从 KNX 总线读取状态
    - `<minutes>` 等同于 "expire \<minutes\>"
    - `init` 仅在启动时初始化状态
  required: false
  type: [boolean, string, integer]
  default: true
{% endconfiguration %}

{% enddetails %}

## 数值类型

下表列出了支持的数值数据点类型（DPT）。您可以在 YAML 配置中使用 `type` 字段或以字符串形式使用 DPT 编号来指定实体的数据类型。

| KNX DPT | type                          | size in byte |           range            | unit           |
| ------: | ----------------------------- | -----------: | :------------------------: | -------------- |
|       5 | 1byte_unsigned                |            1 |         0 ... 255          |                |
|   5.001 | percent                       |            1 |         0 ... 100          | %              |
|   5.003 | angle                         |            1 |         0 ... 360          | °              |
|   5.004 | percentU8                     |            1 |         0 ... 255          | %              |
|   5.005 | decimal_factor                |            1 |         0 ... 255          |                |
|   5.006 | tariff                        |            1 |         0 ... 254          |                |
|   5.010 | pulse                         |            1 |         0 ... 255          | counter pulses |
|       6 | 1byte_signed                  |            1 |        -128 ... 127        |                |
|   6.001 | percentV8                     |            1 |        -128 ... 127        | %              |
|   6.010 | counter_pulses                |            1 |        -128 ... 127        | counter pulses |
|       7 | 2byte_unsigned                |            2 |        0 ... 65535         |                |
|   7.001 | pulse_2byte                   |            2 |        0 ... 65535         | pulses         |
|   7.002 | time_period_msec              |            2 |        0 ... 65535         | ms             |
|   7.003 | time_period_10msec            |            2 |        0 ... 65535         | ms             |
|   7.004 | time_period_100msec           |            2 |        0 ... 65535         | ms             |
|   7.005 | time_period_sec               |            2 |        0 ... 65535         | s              |
|   7.006 | time_period_min               |            2 |        0 ... 65535         | min            |
|   7.007 | time_period_hrs               |            2 |        0 ... 65535         | h              |
|   7.011 | length_mm                     |            2 |        0 ... 65535         | mm             |
|   7.012 | current                       |            2 |        0 ... 65535         | mA             |
|   7.013 | brightness                    |            2 |        0 ... 65535         | lx             |
|   7.600 | color_temperature             |            2 |        0 ... 65535         | K              |
|       8 | 2byte_signed                  |            2 |      -32768 ... 32767      |                |
|   8.001 | pulse_2byte_signed            |            2 |      -32768 ... 32767      | pulses         |
|   8.002 | delta_time_ms                 |            2 |      -32768 ... 32767      | ms             |
|   8.003 | delta_time_10ms               |            2 |      -32768 ... 32767      | ms             |
|   8.004 | delta_time_100ms              |            2 |      -32768 ... 32767      | ms             |
|   8.005 | delta_time_sec                |            2 |      -32768 ... 32767      | s              |
|   8.006 | delta_time_min                |            2 |      -32768 ... 32767      | min            |
|   8.007 | delta_time_hrs                |            2 |      -32768 ... 32767      | h              |
|   8.010 | percentV16                    |            2 |      -32768 ... 32767      | %              |
|   8.011 | rotation_angle                |            2 |      -32768 ... 32767      | °              |
|   8.012 | length_m                      |            2 |      -32768 ... 32767      | m              |
|       9 | 2byte_float                   |            2 |  -671088.64 ... 670760.96  |                |
|   9.001 | temperature                   |            2 |      -273 ... 670760       | °C             |
|   9.002 | temperature_difference_2byte  |            2 |     -670760 ... 670760     | K              |
|   9.003 | temperature_a                 |            2 |     -670760 ... 670760     | K/h            |
|   9.004 | illuminance                   |            2 |        0 ... 670760        | lx             |
|   9.005 | wind_speed_ms                 |            2 |        0 ... 670760        | m/s            |
|   9.006 | pressure_2byte                |            2 |        0 ... 670760        | Pa             |
|   9.007 | humidity                      |            2 |        0 ... 670760        | %              |
|   9.008 | ppm                           |            2 |  -671088.64 ... 670760.96  | ppm            |
|   9.009 | air_flow                      |            2 |  -671088.64 ... 670760.96  | m³/h           |
|   9.010 | time_1                        |            2 |     -670760 ... 670760     | s              |
|   9.011 | time_2                        |            2 |     -670760 ... 670760     | ms             |
|   9.020 | voltage                       |            2 |  -671088.64 ... 670760.96  | mV             |
|   9.021 | curr                          |            2 |  -671088.64 ... 670760.96  | mA             |
|   9.022 | power_density                 |            2 |  -671088.64 ... 670760.96  | W/m²           |
|   9.023 | kelvin_per_percent            |            2 |  -671088.64 ... 670760.96  | K/%            |
|   9.024 | power_2byte                   |            2 |  -671088.64 ... 670760.96  | kW             |
|   9.025 | volume_flow                   |            2 |  -671088.64 ... 670760.96  | l/h            |
|   9.026 | rain_amount                   |            2 |  -671088.64 ... 670760.96  | l/m²           |
|   9.027 | temperature_f                 |            2 |     -459.6 ... 670760      | °F             |
|   9.028 | wind_speed_kmh                |            2 |        0 ... 670760        | km/h           |
|   9.029 | absolute_humidity             |            2 |        0 ... 670760        | g/m³           |
|   9.030 | concentration_ugm3            |            2 |        0 ... 670760        | μg/m³          |
|     9.? | enthalpy                      |            2 |  -671088.64 ... 670760.96  | H              |
|      12 | 4byte_unsigned                |            4 |      0 ... 4294967295      |                |
|  12.001 | pulse_4_ucount                |            4 |      0 ... 4294967295      | counter pulses |
|  12.100 | long_time_period_sec          |            4 |      0 ... 4294967295      | s              |
|  12.101 | long_time_period_min          |            4 |      0 ... 4294967295      | min            |
|  12.102 | long_time_period_hrs          |            4 |      0 ... 4294967295      | h              |
| 12.1200 | volume_liquid_litre           |            4 |      0 ... 4294967295      | l              |
| 12.1201 | volume_m3                     |            4 |      0 ... 4294967295      | m³             |
|      13 | 4byte_signed                  |            4 | -2147483648 ... 2147483647 |                |
|  13.001 | pulse_4byte                   |            4 | -2147483648 ... 2147483647 | counter pulses |
|  13.002 | flow_rate_m3h                 |            4 | -2147483648 ... 2147483647 | m³/h           |
|  13.010 | active_energy                 |            4 | -2147483648 ... 2147483647 | Wh             |
|  13.011 | apparant_energy               |            4 | -2147483648 ... 2147483647 | VAh            |
|  13.012 | reactive_energy               |            4 | -2147483648 ... 2147483647 | VARh           |
|  13.013 | active_energy_kwh             |            4 | -2147483648 ... 2147483647 | kWh            |
|  13.014 | apparant_energy_kvah          |            4 | -2147483648 ... 2147483647 | kVAh           |
|  13.015 | reactive_energy_kvarh         |            4 | -2147483648 ... 2147483647 | kVARh          |
|  13.016 | active_energy_mwh             |            4 | -2147483648 ... 2147483647 | MWh            |
|  13.100 | long_delta_timesec            |            4 | -2147483648 ... 2147483647 | s              |
| 13.1200 | delta_volume_liquid_litre     |            4 | -2147483648 ... 2147483647 | L              |
| 13.1201 | delta_volume_m3               |            4 | -2147483648 ... 2147483647 | m³             |
|      14 | 4byte_float                   |            4 |                            |                |
|  14.000 | acceleration                  |            4 |                            | m/s²           |
|  14.001 | acceleration_angular          |            4 |                            | rad/s²         |
|  14.002 | activation_energy             |            4 |                            | J/mol          |
|  14.003 | activity                      |            4 |                            | s⁻¹            |
|  14.004 | mol                           |            4 |                            | mol            |
|  14.005 | amplitude                     |            4 |                            |                |
|  14.006 | angle_rad                     |            4 |                            | rad            |
|  14.007 | angle_deg                     |            4 |                            | °              |
|  14.008 | angular_momentum              |            4 |                            | J s            |
|  14.009 | angular_velocity              |            4 |                            | rad/s          |
|  14.010 | area                          |            4 |                            | m²             |
|  14.011 | capacitance                   |            4 |                            | F              |
|  14.012 | charge_density_surface        |            4 |                            | C/m²           |
|  14.013 | charge_density_volume         |            4 |                            | C/m³           |
|  14.014 | compressibility               |            4 |                            | m²/N           |
|  14.015 | conductance                   |            4 |                            | S              |
|  14.016 | electrical_conductivity       |            4 |                            | S/m            |
|  14.017 | density                       |            4 |                            | kg/m³          |
|  14.018 | electric_charge               |            4 |                            | C              |
|  14.019 | electric_current              |            4 |                            | A              |
|  14.020 | electric_current_density      |            4 |                            | A/m²           |
|  14.021 | electric_dipole_moment        |            4 |                            | C m            |
|  14.022 | electric_displacement         |            4 |                            | C/m²           |
|  14.023 | electric_field_strength       |            4 |                            | V/m            |
|  14.024 | electric_flux                 |            4 |                            | c              |
|  14.025 | electric_flux_density         |            4 |                            | C/m²           |
|  14.026 | electric_polarization         |            4 |                            | C/m²           |
|  14.027 | electric_potential            |            4 |                            | V              |
|  14.028 | electric_potential_difference |            4 |                            | V              |
|  14.029 | electromagnetic_moment        |            4 |                            | A m²           |
|  14.030 | electromotive_force           |            4 |                            | V              |
|  14.031 | energy                        |            4 |                            | J              |
|  14.032 | force                         |            4 |                            | N              |
|  14.033 | frequency                     |            4 |                            | Hz             |
|  14.034 | angular_frequency             |            4 |                            | rad/s          |
|  14.035 | heatcapacity                  |            4 |                            | J/K            |
|  14.036 | heatflowrate                  |            4 |                            | W              |
|  14.037 | heat_quantity                 |            4 |                            | J              |
|  14.038 | impedance                     |            4 |                            | Ω              |
|  14.039 | length                        |            4 |                            | m              |
|  14.040 | light_quantity                |            4 |                            | lm s           |
|  14.041 | luminance                     |            4 |                            | cd/m²          |
|  14.042 | luminous_flux                 |            4 |                            | lm             |
|  14.043 | luminous_intensity            |            4 |                            | cd             |
|  14.044 | magnetic_field_strength       |            4 |                            | A/m            |
|  14.045 | magnetic_flux                 |            4 |                            | Wb             |
|  14.046 | magnetic_flux_density         |            4 |                            | T              |
|  14.047 | magnetic_moment               |            4 |                            | A m²           |
|  14.048 | magnetic_polarization         |            4 |                            | T              |
|  14.049 | magnetization                 |            4 |                            | A/m            |
|  14.050 | magnetomotive_force           |            4 |                            | A              |
|  14.051 | mass                          |            4 |                            | kg             |
|  14.052 | mass_flux                     |            4 |                            | kg/s           |
|  14.053 | momentum                      |            4 |                            | N/s            |
|  14.054 | phaseanglerad                 |            4 |                            | rad            |
|  14.055 | phaseangledeg                 |            4 |                            | °              |
|  14.056 | power                         |            4 |                            | W              |
|  14.057 | powerfactor                   |            4 |                            |                |
|  14.058 | pressure                      |            4 |                            | Pa             |
|  14.059 | reactance                     |            4 |                            | Ω              |
|  14.060 | resistance                    |            4 |                            | Ω              |
|  14.061 | resistivity                   |            4 |                            | Ωm             |
|  14.062 | self_inductance               |            4 |                            | H              |
|  14.063 | solid_angle                   |            4 |                            | sr             |
|  14.064 | sound_intensity               |            4 |                            | W/m²           |
|  14.065 | speed                         |            4 |                            | m/s            |
|  14.066 | stress                        |            4 |                            | Pa             |
|  14.067 | surface_tension               |            4 |                            | N/m            |
|  14.068 | common_temperature            |            4 |                            | °C             |
|  14.069 | absolute_temperature          |            4 |                            | K              |
|  14.070 | temperature_difference        |            4 |                            | K              |
|  14.071 | thermal_capacity              |            4 |                            | J/K            |
|  14.072 | thermal_conductivity          |            4 |                            | W/mK           |
|  14.073 | thermoelectric_power          |            4 |                            | V/K            |
|  14.074 | time_seconds                  |            4 |                            | s              |
|  14.075 | torque                        |            4 |                            | Nm             |
|  14.076 | volume                        |            4 |                            | m³             |
|  14.077 | volume_flux                   |            4 |                            | m³/s           |
|  14.078 | weight                        |            4 |                            | N              |
|  14.079 | work                          |            4 |                            | J              |
|  14.080 | apparent_power                |            4 |                            | VA             |
| 14.1200 | volume_flux_meter             |            4 |                            | m³/h           |
| 14.1201 | volume_flux_ls                |            4 |                            | L/s            |
|  16.000 | string                        |           14 |           ASCII            |                |
|  16.001 | latin_1                       |           14 |    ISO 8859-1 / Latin-1    |                |
|  17.001 | scene_number                  |            1 |          1 ... 64          |                |
|      29 | 8byte_signed                  |            8 |    ±9223372036854775807    |                |
|  29.010 | active_energy_8byte           |            8 |    ±9223372036854775807    | Wh             |
|  29.011 | apparant_energy_8byte         |            8 |    ±9223372036854775807    | VAh            |
|  29.012 | reactive_energy_8byte         |            8 |    ±9223372036854775807    | VARh           |
## 已知限制

- 该集成旨在兼容来自不同制造商和不同年代的多种 KNX 设备。然而，有些设备使用非标准的 <abbr title="data point type">DPT</abbr>（数据点类型），或以专有方式使用报文。在这些情况下，您可能无法直接通过该集成配置 {% term entities %}（实体）。不过，您仍然可以使用 [Template 实体](/home-assistant/integrations/template/) 配合 [KNX 报文触发器](#telegram-trigger) 来解决此问题。

- [面向 AI 对话代理的 KNX 工具](#knx-tools-for-ai-conversation-agents) 每次调用最多返回 1000 条记录。代理可以分页浏览其余内容，但需要在单个回答中获取整个项目或完整报文历史的问题可能无法得到完整回答。

- KNX 工具处理的是原始 KNX 数据：组地址、个体地址和 <abbr title="data point types">DPT</abbr>（数据点类型）。它们并不知道您根据这些组地址创建的 Home Assistant {% term entities %}（实体）。要让代理也能控制这些实体，请在选择 **KNX** 的同时保持选中 **Device control**。

- 底层的 [`xknx` 库](https://github.com/XKNX/xknx) 不直接支持 USB 总线接口。不过，您可以尝试在 Home Assistant 旁边运行一个软件 KNX 路由器（如 `Calimero` 或 `knxd`），作为 USB 到 IP 的桥接。为了获得最佳可靠性，建议使用经过认证的 KNX IP 接口或路由器。

## 故障排除 / 常见问题

### KNX 集成的日志

KNX 通信使用 [`xknx` 库](https://github.com/XKNX/xknx)。它提供了多种日志处理器，用于监控和调试目的。
在您的 Home Assistant {% term "`configuration.yaml`" %} 中添加以下几行以启用它们：

```yaml
logger:
  default: warning
  logs:
    # For most debugging needs `xnx.log` and `xknx.telegram` are a good choice.
    xknx: info  # sets the level of all loggers
    # Loggers for different layers of KNX communication
    xknx.log: debug  # provides general information (connection, etc.)
    xknx.telegram: debug  # logs telegrams before they are being processed or sent
    xknx.cemi: debug  # logs incoming and outgoing CEMI frames
    xknx.data_secure: debug  # logs Data Secure relevant information
    xknx.ip_secure: debug  # logs IP Secure relevant information
    xknx.knx: debug  # logs incoming and outgoing KNX/IP frames
    xknx.raw_socket: warning  # logs incoming UDP/TCP frames in raw hex format at socket level
    # Loggers for xknx internals
    xknx.ga_dpt: warning  # logs when payloads can't be decoded with given project file information
    xknx.state_updater: warning  # provides information about the state updater
```

您可以使用 `logger.set_level` 动作在运行中的实例上更改某个处理器的日志级别。
{% my tools_perform_action badge service="logger.set_level" %}

### 组地址无法读取

每个 `*_state_address` 在启动时会按顺序读取，除非配置了其他方式。如果您在日志中看到以下错误，说明某个组地址未能在 Home Assistant 发出的 GroupValueRead 请求的时限内被读取。

```log
> Could not sync group address '1/2/3' (Entity name - Feature)
> Error: KNX bus did not respond in time (2.0 secs) to GroupValueRead request for: '1/2/3'
```

#### ETS 中没有分配给该组地址（GA）的组对象（GO）设置了读取标志（Read-Flag）

- 为分配给该 GA 的*一个* GO 启用读取标志。选择最可能保存当前状态的那个（例如，对于灯实体的 `brightness_state_address`，选择调光执行器对应的 GO）。

#### 响应报文未经过安装中的线路耦合器、路由器或其他过滤器

- 如果您的接口应用程序支持，请在 ETS 中将 Home Assistant 使用的组地址分配给所使用的接口。ETS 会生成过滤表，在更新线路耦合器的应用程序后应用到它们。
- 如果您的接口应用程序不支持该功能，请在 ETS 中为 Home Assistant 使用一个虚拟设备。这些设备可以在 ETS 在线目录中找到。将其分配到您的接口连接 Home Assistant 的线路上，并将其组对象链接到您在 Home Assistant 中使用的组地址。

### 系统无响应

- 记录错误的超时时间（2 秒）是在 GroupValueRead 请求计划发送时启动的。在高负载的系统上，发送可能会延迟（例如，Raspberry Pi 在启动时运行大量集成）。
传入的响应报文始终会被处理，因此不会丢失任何信息。

### 重复的实体

如果您在日志中发现以下错误，说明您的配置中似乎存在重复的实体。

```log
Platform knx does not generate unique IDs. ID 1/2/3 already exists - ignoring platform.name
```

KNX 实体的 `unique_id` 是根据必需的配置值生成的。

- binary_sensor：`state_address`
- climate：`temperature_address` `target_temperature_state_address` `target_temperature_address` `setpoint_shift_address`
- cover：`move_long_address` `position_address`
- fan：`address`
- light：`address`，或当仅使用 `individual_colors` 时所有 `brightness_address` 的组合
- notify：`address`
- scene：`address` 和 `scene_number`
- sensor：`state_address`
- switch：`address`
- weather：`address_temperature`

同一平台上不能有多个实体共享这些完全相同的组地址，即使它们在其他配置上有所不同。

## 移除集成

可以通过以下步骤移除该集成：

{% include integrations/remove_device_service.md %}

此外，请从您的 {% term "`configuration.yaml`" %} 中移除 `knx:`。

{% warning %}

移除集成将删除已上传的钥匙串文件、ETS 项目信息、报文历史记录，以及通过 UI 面板完成的所有实体配置。

{% endwarning %}
