---
description: 将 Homematic 集成到 Home Assistant 的说明。
ha_release: 0.23
ha_domain: homematic
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[Homematic](https://www.eq-3.com/products/homematic.html) {% term integration %} 集成提供与您的 CCU/Homegear 的双向通信。它使用 XML-RPC 连接来设置设备上的值，并订阅以接收设备和 CCU 发出的事件。
如果您使用的是 Homegear 并配对了 [Intertechno](https://intertechno.at/) 设备，也可以进行单向通信。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器
- 温控
- 卷帘
- 灯
- 锁
- 通知
- 传感器
- 开关

大多数有线和无线设备以及许多 IP 设备都受支持。如果您的设置中混合了多种协议，则必须使用相应的端口配置额外的[接口](/home-assistant/integrations/homematic#interfaces)。默认使用端口 2001，即无线设备。有线设备通常通过端口 2000 访问，IP 设备通过端口 2010 访问。CCU 提供的虚拟温控器组使用端口 9292，**并且**需要您将 `path` 设置设为 `/groups`。在 CCU3 上使用 SSL 时，默认情况下可以使用通常端口前加 4 的端口。因此 2001 变为 42001，2010 变为 42010，依此类推。

{% important %}
自 CCU 版本 3 起，内部防火墙默认启用。您必须在 CCU 的安全设置中授予 `XML-RPC API` 完全访问权限，或者指定 Home Assistant 实例的 IP 地址并将其加入允许列表。
{% endimportant %}

如果您想查看您拥有的特定设备是否受支持，请前往 [pyhomematic](https://github.com/danielperna84/pyhomematic/tree/master/pyhomematic/devicetypes) 仓库并浏览源代码。包含设备标识符（例如 HM-Sec-SC-2）的字典可以在相关模块的底部附近找到。如果您的设备不受支持，欢迎贡献代码。

我们会自动检测所有当前支持的设备，并尝试生成有用的名称。如果您启用了名称解析，我们会尝试从元数据（Homegear）、JSON-RPC 或您可能安装在 CCU 上的 XML-API 获取名称。由于这可能会失败，因此默认情况下是禁用的。
您可以使用 Home Assistant 的[自定义](/home-assistant/docs/configuration/customizing-entities/)功能手动重命名创建的实体。Homematic 集成也受[实体注册表](https://contributors.home-assistant.io/core/entities/registry/)支持，它允许您直接在 Home Assistant UI 中更改友好名称和实体 ID。

## 配置

要设置此集成，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
homematic:
  interfaces:
    wireless:
      host: 127.0.0.1
```

配置变量（全局）：

{% configuration %}
interfaces:
  description: 要集成到 Home Assistant 的每个 XML-RPC 接口的配置。
  required: true
  type: list
hosts:
  description: 要集成到 Home Assistant 的每个集线器（CCU/Homegear）的配置。
  required: false
  type: list
local_ip:
  description: 运行 Home Assistant 的设备的 IP。对于特殊的网络设置，可覆盖自动检测的值。
  required: false
  type: string
  default: 0.0.0.0
local_port:
  description: 与 Home Assistant 连接的端口。默认情况下是随机分配的。
  required: false
  type: integer
{% endconfiguration %}

配置变量（接口）：

{% configuration %}
host:
  description: CCU/Homegear 设备或 Home Assistant 应用的 IP 地址或主机名。
  required: true
  type: string
port:
  description: "CCU/Homegear XML-RPC 服务器的端口。无线：2001，有线：2000，IP：2010，温控器组：9292。在 CCU3 上启用 SSL 时，通常会在端口前加一个 4。例如，启用 SSL 后 2001 变为 42001。"
  required: false
  type: integer
ssl:
  default: false
  description: 如果在 CCU3 上启用了 SSL 支持，则设置为 `true`。
  required: false
  type: boolean
verify_ssl:
  default: false
  description: 如果使用有效的证书，则设置为 `true`。默认值为 `false`，因为通常配置的是自签名证书。
  required: false
  type: boolean
callback_ip:
  description: 如果 Home Assistant 可以通过与 CCU 不同的 IP 访问（例如 NAT 或 Docker），请设置此项。
  required: false
  type: string
callback_port:
  description: 如果 Home Assistant 可以通过与 CCU 不同的端口访问（例如 NAT 或 Docker），请设置此项。
  required: false
  type: integer
resolvenames:
  description: 尝试获取设备名称。如果未指定，默认为 `false`。
  required: false
  type: string
  default: false
jsonport:
  description: CCU JSON-RPC 服务器的端口。默认值为 80，但在通过 Docker 虚拟运行 CCU 或启用 SSL 时可能会有所不同。
  required: false
  type: integer
username:
  description: 通过 JSON-RPC 获取名称时，您需要指定一个对 CCU 具有访客访问权限的用户。如果您在 CCU 上使用变量，则需要管理员权限。
  required: false
  type: string
password:
  description: 通过 JSON-RPC 获取名称时，您需要指定上面配置的用户的密码。
  required: false
  type: string
path:
  description: 使用端口 9292 时设置为 `/groups`。
  required: false
  type: string
{% endconfiguration %}

配置变量（主机）：

{% configuration %}
host:
  description: CCU/Homegear 设备的 IP 地址。
  required: true
  type: string
port:
  description: "CCU/Homegear XML-RPC 服务器的端口。无线：2001，有线：2000，IP：2010"
  required: false
  type: integer
username:
  description: 通过 JSON-RPC 获取名称时，您需要指定一个对 CCU 具有访客访问权限的用户。
  required: false
  type: string
password:
  description: 通过 JSON-RPC 获取名称时，您需要指定上面配置的用户的密码。
  required: false
  type: string
{% endconfiguration %}

### 多协议及其他选项的配置示例

```yaml
homematic:
  interfaces:
    rf:
      host: 127.0.0.1
      resolvenames: "json"
      username: "Admin"
      password: "secret"
    wired:
      host: 127.0.0.1
      port: 2000
      resolvenames: "json"
      username: "Admin"
      password: "secret"
    ip:
      host: 127.0.0.1
      port: 2010
    groups:
      host: 127.0.0.1
      port: 9292
      resolvenames: "json"
      username: "Admin"
      password: "secret"
      path: /groups
  hosts:
    ccu2:
      host: 127.0.0.1
      port: 2001
      username: "Admin"
      password: "secret"

```

### `resolvenames` 选项

我们使用三种方法来获取设备名称。每种方法都假设您已在现有的 Homematic 设置中正确命名了设备。一般建议：设备名称使用 ASCII 字符。Home Assistant 不会在实体名称中包含非 ASCII 字符。

1. `json`：CCU 允许您通过 JSON-RPC 获取已配对设备的详细信息。为此，您需要在集成配置中添加有效的凭据。访客访问权限足以查询设备名称。
2. `xml`：如果您使用 CCU，有一个名为 "XML-API" 的 Home Assistant 应用。安装后，您可以使用 XML-RPC 从 CCU 获取各种信息。我们可以利用这一点来获取在 CCU 中设置的设备名称。我们不支持此方法的身份验证。应优先使用 `json` 方法而不是 `xml`。对 XML-API 的支持仅用于向下兼容，并可能在未来的版本中被禁用。
3. `metadata`：Homegear 通过设备内部具有的元数据提供设备名称。使用 HM-CFG-LAN 接口时，您通常使用配置软件（"HomeMatic-Komponenten konfigurieren" 是桌面上默认的快捷方式名称）来配对和配置设备。配对设备后，您会看到它们列在表格中。最左侧的列（名称）预填了默认名称。您可以点击该名称并输入您喜欢的任何名称。

名称解析可能需要一些时间。因此，当您启动 Home Assistant 时，起初可能看不到设备。对于拥有 20 多个设备的设置，可能需要长达一分钟的时间才能在 UI 中显示所有设备。

### 多个主机

为了允许与多个主机或不同协议（无线、有线和 IP）并行通信，将建立多个连接，每个连接对应一个配置的目标。您为主机选择的名称必须唯一，并且仅限于 ASCII 字母。
使用多个主机的缺点是，动作（如下所述）可能无法按预期工作。只有一个连接可用于动作，这限制了动作可以使用的设备/变量范围为主机的范围/协议。
这*不会*影响 Home Assistant 中的实体。它们都使用自己的连接并按预期工作。

### 读取实体的属性

大多数设备除了其状态之外，还有其他属性，例如电池状态或阀门位置。可以通过自动化中的模板访问这些属性，甚至可以使用[模板传感器](/home-assistant/integrations/template)集成将它们作为独立的实体。以下是一个模板传感器的示例，它显示温控器的阀门位置。

```yaml
template:
  - sensor:
    - name: "Bedroom valve"
      state: "{{ state_attr('climate.leq123456', 'level') }}"
```

### 变量

可以读取和设置您在 CCU/Homegear 上设置的系统变量的值。支持设置的值类型为浮点型和布尔型变量。使用 CCU 时，需要具有管理员权限的用户。
变量的状态可通过您的集线器实体（例如 `homematic.ccu2`）的属性获取。使用模板（如上所述）使您的变量可用于自动化或作为实体。
变量的值每 30 秒从 CCU/Homegear 轮询一次。设置变量的值会立即发生并直接推送。

### 事件

当 Homematic 设备更改其状态或其他内部值时，CCU/Homegear 会向 Home Assistant 发送事件消息。这些事件会被自动解析，Home Assistant 中的实体会被更新。不过，您也可以手动使用这些事件来触发自动化。有两种事件类型可用：

- `homematic.keypress`：适用于带按钮的设备，请参阅下面的信息
- `homematic.impulse`：适用于脉冲传感器

#### 带按钮的设备

带按钮的设备（例如 HM-Sen-MDIR-WM55、遥控器）在 UI 中可能不会完全显示。这是有意为之，因为按钮在这里没有任何价值，它们只是触发事件。
举个例子：
HM-Sen-MDIR-WM55 运动探测器将显示为 2 个实体：一个运动传感器和一个亮度传感器。除此之外，我们还有 2 组（每个按钮一组）各 4 个事件：PRESS_SHORT、PRESS_LONG、PRESS_CONT、PRESS_LONG_RELEASE。请注意，有些设备并不提供所有这些事件。但一般来说：如果可以按下它，它通常至少具有 PRESS_SHORT。

以下是如何在自动化中使用这些事件的示例：

```yaml
automation:
  triggers:
    - trigger: event
      event_type: homematic.keypress
      event_data:
        name: "Kitchen Switch"
        channel: 1
        param: PRESS_SHORT
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.Kitchen_Ambience
```

channel 参数等于您为其配置自动化的按钮的通道。您可以在用于配对设备的 UI 中查看可用的通道。
名称取决于您是否选择解析名称。如果没有，它将是设备 ID（例如 LEQ1234657）。如果您选择解析名称（并且解析成功），它将是您在 CCU 或元数据中设置的名称（例如 "Kitchen Switch"）。

您可以通过查看终端输出来测试您的按钮在 Home Assistant 中是否有效。按下按钮时，应出现类似以下的行：

```bash
2018-01-27 11:51:32 INFO (Thread-12) [pyhomematic.devicetypes.generic] HMGeneric.event: address=MEQ1234567:6, interface_id=homeassistant-CCU2, key=PRESS_SHORT, value=True
2018-01-27 11:51:32 INFO (MainThread) [homeassistant.core] Bus:Handling <Event homematic.keypress[L]: param=PRESS_SHORT, name=your_nice_name, channel=6>
2018-01-27 11:51:32 INFO (Thread-12) [pyhomematic.devicetypes.generic] HMGeneric.event: address=MEQ1234567:6, interface_id=homeassistant-CCU2, key=INSTALL_TEST, value=True
```

可能会出现 "your_nice_name" 未正确解析的情况；相应的消息（上面示例中的 #2）将缺失。这可能是由于您的 HM 接口与 HM 设备之间的安全通信所致。您可以在 HM 接口中将通信从 "secure" 更改为 "standard" 来解决该问题（在 "Einstellungen" - "Geräte" 中找到您的设备，并将 "Übertragungsmodus" 从 secure 更改为 standard）——对于需要安全通信的设备，不建议这样做。

#### Homematic IP 设备的 `homematic.keypress` 事件

要获取某些 Homematic IP 设备（如 WRC2 / WRC6（墙壁开关）、SPDR（通道传感器）或 KRC4（钥匙扣遥控器））的 `homematic.keypress` 事件，您必须在 CCU 中临时为每个通道创建一个空程序：

1. 在 CCU 管理面板的菜单中，转到 `Programs and connections` > `Programs & CCU connection`
2. 在底部菜单中转到 `New`
3. 点击 `Condition: If...` 下方的加号图标，然后按下按钮 `Device selection`
4. 选择您需要的设备通道之一（WRC2 / WRC6 为 1-2 / 1-6，SPDR 为 2-3）
5. 选择短按或长按
6. 使用 `OK` 按钮保存程序
7. 按照步骤 5 中的配置按下按钮来触发程序。您的设备可能会通过绿色 LED 或类似方式指示成功。当您在 CCU 的 `Status and control` > `Devices` 中选择该设备时，`Last Modified` 字段应不再为空
8. 当您的通道正常工作后，您可以编辑它以逐个选择其他通道
9. 最后，您可以从 CCU 中删除此程序

{% include integrations/actions.md %}

## 集成 HMIP-DLD

在当前的 `pyhomematic` 实现中，没有可用于 HMIP 门锁（HMIP-DLD）的默认集成。
一种解决方法是在您的配置中定义一个模板锁：

```yaml
# Example configuration.yaml entry
template:
  - lock:
      - name: "Basedoor"
        unique_id: basedoor
        state: "{{ is_state('sensor.lock_status', 'locked') }}"
        lock:
          - action: homematic.set_device_value
            data:
              address: "002A1BE9A792D2"
              channel: 1
              param: LOCK_TARGET_LEVEL
              value: 0
        unlock:
          - action: homematic.set_device_value
            data:
              address: "002A1BE9A792D2"
              channel: 1
              param: LOCK_TARGET_LEVEL
              value: 1
```

## 检测连接丢失

当与您的 Homematic CCU 或 Homegear 的连接丢失时，Home Assistant 将停止从设备获取更新。例如，这可能在重启 CCU 后发生。由于通信协议的性质，这无法自动处理，因此在这种情况下您必须调用 *homematic.reconnect*。这就是为什么通常最好检查您的 Homematic 集成是否仍在正常更新，以检测连接丢失。这可以通过自动化以多种方式完成：

- 如果您有一个知道会频繁更新的传感器（例如室外温度传感器、电压传感器或光照传感器），您可以设置一个辅助二进制传感器和如下自动化：

```yaml
template:
  - binary_sensor:
      - name: "Homematic is sending updates"
        state: >-
          {{ (now() - states.sensor.office_voltage.last_changed).seconds < 600 }}

automation:
  - alias: "Homematic Reconnect"
    triggers:
      - trigger: state
        entity_id: binary_sensor.homematic_is_sending_updates
        to: "off"
    actions:
      # Reconnect, if sensor has not been updated for over 10 minutes
      - action: homematic.reconnect
```

  重要的部分是 `sensor.time` 实体（来自 time_date 集成）。它会在传感器的每次更改时以及每分钟更新二进制传感器。如果 Homematic 传感器不再发送任何更新，`sensor.time` 将在最后一次传感器更新 10 分钟后将二进制传感器设置为 `off`。这将触发自动化。

- 如果您有 CCU，您还可以在 CCU 上创建一个系统变量，用于存储其上次重启时间。由于 Home Assistant 仍然可以从 CCU 刷新系统变量（即使在重启之后），这是调用 *homematic.reconnect* 的另一种选择。尽管此选项对许多人来说看起来更可取，因为它不依赖于传感器，但它**不如**检查传感器更新那样**可靠**。由于 CCU 上的变量仅在启动时更改，任何导致 Home Assistant 与 CCU 之间的连接中断但不会导致重启的问题（例如网络问题）都不会被检测到。具体做法如下：

  1. 在 CCU 上创建一个字符串变量 **V_Last_Reboot**

  2. 在 CCU 上创建一个**没有任何条件**的新程序，它以 30 秒的延迟执行以下 *HM-Script*。该脚本需要在 `Activity: Then` 部分中实现。

     ```javascript
     var obj = dom.GetObject("V_Last_Reboot");
     string now = system.Date("%d.%m.%Y %H:%M:%S");
     obj.State(now);
     ```

     Homematic CCU 会在每次重启时执行所有满足其条件的活动程序（本例中没有条件）。

  3. 在 Home Assistant 中设置一个模板传感器，其中包含系统变量的值：

     ```yaml
     template:
       - sensor:
         - name: "v last reboot"
           state: "{{ state_attr('homematic.ccu2', 'V_Last_Reboot') or '01.01.1970 00:00:00' }}"
           icon: "mdi:clock"
     ```


  4. 设置一个自动化，每当传感器变量更改时调用 *homematic.reconnect*：

     ```yaml
     automation:
       - alias: "Homematic CCU Reboot"
         triggers:
           - trigger: state
             entity_id: sensor.v_last_reboot
         actions:
           - action: homematic.reconnect
     ```

## 通知

`homematic` 通知平台可以调用 Homematic 设备。

要在您的安装中使用此通知平台，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

### 配置

```yaml
# Example configuration.yaml entry
notify:
  - name: my_hm
    platform: homematic
    address: "NEQXXXXXXX"
    channel: 2
    param: "SUBMIT"
    value: "1,1,108000,8"
```

{% configuration %}
address:
  description: 您的 Homematic 设备的地址。该地址是设备在 CCU 的 `devices` 部分中 `serial number` 列中显示的序列号。
  required: true
  type: string
channel:
  description: 您的 Homematic 设备的通道。
  required: true
  type: integer
param:
  description: Homematic 设备的附加参数。
  required: true
  type: string
interface:
  description: 设置配置中接口的名称。
  required: false
  type: string
value:
  description: 这是设置在设备上的值。它因设备而异。
  required: true
  type: string
{% endconfiguration %}

### 用法

`homematic` 是一个通知平台，可以通过调用 notify 动作来控制，[如这里所述](/home-assistant/integrations/notify/)。

只处理事件负载的 `data` 部分。此部分可以指定或覆盖作为配置变量给出的值：

```json
{
  "data": {
    "address": "NEQXXXXXXX",
    "channel": 2,
    "param": "SUBMIT",
    "value": "1,1,108000,8"
  }
}
```

可以提供模板来计算该值：

{% raw %}

```json
{
  "data": {
    "value": "1,1,108000{% if is_state('binary_sensor.oeqxxxxxxx_state', 'on') %},1{% endif %}{% if is_state('binary_sensor.oeqxxxxxxx_state', 'on') %},2{% endif %}"
  }
}
```

{% endraw %}

您还可以使用组通知来指定事件负载（而不是为通知本身指定值）：

```yaml
notify:
  - name: my_hm
    platform: homematic
    address: NEQXXXXXXX
  - name: group_hm
    platform: group
    services:
      - action: my_hm
        data:
          data:
            value: "1,1,108000{% if is_state('binary_sensor.oeqxxxxxxx_state', 'on') %},1{% endif %}{% if is_state('binary_sensor.oeqxxxxxxx_state', 'on') %},2{% endif %}"

alert:
  temperature:
    name: Temperature too high
    done_message: Temperature OK
    entity_id: binary_sensor.temperature_too_high
    can_acknowledge: true
    notifiers:
      - group_hm
```

第一个 `data` 元素属于 `my_hm` 动作，而第二个属于事件负载。
