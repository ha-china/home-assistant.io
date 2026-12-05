---
description: 在 Home Assistant 中设置 Egardia / Woonveilig 的说明。
ha_release: 0.65
ha_domain: egardia
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Egardia** {% term integration %} 集成可以控制 [Egardia](https://egardia.com/)/[Woonveilig](https://woonveilig.nl) 控制面板。这些报警面板在全球以不同的品牌名称销售，包括荷兰的 Woonveilig。此集成已在 Egardia/Woonveilig 平台的 WL-1716、GATE-01、GATE-02 和 GATE-03 版本上测试过。您不仅可以集成报警控制面板，受支持的传感器（目前为门磁）也会自动添加。

您需要知道报警面板在本地网络中的 IP 地址。通过浏览器访问该 IP 地址并使用您的 Egardia/Woonveilig 账户登录，测试是否可以登录面板。

## 基本配置

要在报警面板上启用 {% term integration %} 集成，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

 ```yaml
    # Example configuration.yaml entry
    egardia:
      host: YOUR_HOST
      username: YOUR_USERNAME
      password: YOUR_PASSWORD
```

{% configuration %}
host:
  description: Egardia/Woonveilig 报警面板的本地 IP 地址。
  required: true
  type: string
username:
  description: Egardia/Woonveilig 账户的用户名。
  required: true
  type: string
password:
  description: Egardia/Woonveilig 账户的密码。
  required: true
  type: string
version:
  description: Egardia 系统的版本。目前支持 `GATE-01`、`GATE-02` 和 `GATE-03`。
  required: false
  type: string
  default: "GATE-01"
port:
  description: 报警面板的端口。
  required: false
  type: integer
  default: 80
report_server_enabled:
  description: 启用通过服务器进行报告。
  required: false
  type: string
  default: false
report_server_port:
  description:  Egardia 服务器的端口。
  required: false
  type: integer
  default: 52010
report_server_codes:
  description: 不同状态对应代码列表的映射。
  required: false
  type: map
  keys:
    arm:
      description: “布防（arm）”状态的代码列表。
      required: false
      type: list
    disarm:
      description: “撤防（disarm）”状态的代码列表。
      required: false
      type: list
    armhome:
      description: “在家布防（armhome）”状态的代码列表。
      required: false
      type: list
    triggered:
      description: “触发（triggered）”状态的代码列表。
      required: false
      type: list
    ignore:
      description: 将被忽略的代码列表。
      required: false
      type: list
{% endconfiguration %}

请注意，此基本配置只能让您读取报警的布防/外出布防/撤防状态，并且在报警被触发时**不会**更新状态。这是由于 Egardia 构建其系统的方式所致。报警触发通常通过他们的服务器进行。
不过，您可以使用以下步骤来改变这一点。这是一种更高级（也更有用）的配置。

{% note %}
GATE-02 设备上似乎运行着多个软件版本；我们收到过 GATE-02 用户的报告，他们在 GATE-02 模式下成功运行了此软件包。也有用户报告说，他们需要将版本指定为 GATE-03 才能集成他们的 GATE-02。
{% endnote %}

## 高级配置

1. 登录到您的报警系统控制面板。您需要访问 http://[控制面板的 IP 地址]。由于上面的基本配置中已经用到，您应该已经知道这个地址了。使用您的 Egardia/Woonveilig 用户名和密码登录控制面板。
2. 登录后，进入 *System Settings*（系统设置）、*Report*（报告），并将主服务器的服务器地址更改为您的 Home Assistant 机器的 IP 或主机名。您可以将端口号保持为 52010，也可以更改为您喜欢的任何端口。**请务必更改主服务器的设置，否则消息将无法送达。请注意，这将限制（或完全停止）您通过 Egardia / Woonveilig 服务接收的报警消息数量。** 也许这正是您想要的。请确保通过选择“OK”保存您的设置。**如果系统支持 XMPP，请通过使 XMPP 菜单中的配置失效来禁用 XMPP（例如通过更改用户名）。对于 GATE-03 系统的较新固件，这是必需的，因为当 XMPP 配置有效时，它完全不会使用报告服务器。**
3. Egardia 集成依赖于捕获报警在发生事件（状态变化或触发）时发出的状态代码。这些代码对于每种情况都是唯一的，也就是说，报警在某个传感器被触发时发出的代码是该传感器独有的。此外，如果您有多个用户或遥控器，每个遥控器都有唯一的代码，当使用该遥控器或由该用户更改状态时，报警会发出这些代码。为了使 Egardia 集成正常工作，您需要捕获这些代码。为此，请在您的 Home Assistant 机器上运行 `$ sudo python3 egardiaserver.py`。有关参数的详细文档，请参阅 [python-egardia 仓库](https://github.com/jeroenterheerdt/python-egardia)。此脚本将从您的报警控制面板接收状态代码并显示它们。记录显示的代码及其对应的状态（参见下面的第 4 步）。请确保通过所有可能的方式（所有用户、遥控器、网页登录、应用）将报警状态更改为所有状态（撤防、布防、在家），并以所有可能的方式触发报警，以获得报警系统生成的所有代码的 100% 覆盖。您需要运行此脚本一次，并在捕获所有可能的代码后停止它。此外，如果您以后向报警系统添加用户、遥控器或传感器，请务必重新运行脚本以捕获额外的代码，以便更新您的配置（参见下面的第 4 步）。**为方便起见，在触发报警之前，最好暂时禁用警笛（可以在面板设置中完成）。**
4. 获得代码后，更新您的 {% term "`configuration.yaml`" %}：
   ```yaml
   # Example configuration.yaml entry
   egardia:
   host: YOUR_HOST
   username: YOUR_USERNAME
   password: YOUR_PASSWORD
     report_server_enabled: true
     report_server_port: PORT_OF_EGARDIASERVER (optional, defaults to 52010)
     report_server_codes:
       arm: XXXXXXXXXXXXXXXX, XXXXXXXXXXXXXXXX
       disarm: XXXXXXXXXXXXXXXX, XXXXXXXXXXXXXXXX
       armhome: XXXXXXXXXXXXXXXX
       triggered: XXXXXXXXXXXXXXXX, XXXXXXXXXXXXXXXX, XXXXXXXXXXXXXXXX
       ignore: XXXXXXXXXXXXXXXX
   ```
请注意，对于所有代码组（*arm*、*disarm* 等），可以输入多个代码，因为每个传感器触发时使用不同的代码，并且系统的每个用户都有自己的布防和撤防代码。另请注意，您的系统会进行定期系统检查，这些也会被报告。由于 Home Assistant 没有提供妥善处理它们的方法，您可以将这些代码输入为 *ignore*（同样，这里可以使用多个代码）。如果 egardia 集成收到任何被列为 ignore 的代码，它将忽略这些代码并继续返回旧状态。这在例如您在夜间布防报警时非常有用：通常在夜间至少会发生一次系统检查，如果该代码未在任何地方指定，Home Assistant 会将报警状态设置为其默认值，即未布防。这实际上是错误的。将该代码列为 ignore 会改变这种行为，Home Assistant 将继续显示报警所处的状态（撤防、布防、在家、触发），即使发生系统检查也是如此。
5. 测试您的设置并享受吧。当报警状态发生变化（包括触发）时，集成将会更新。您可以使用它来构建自己的自动化并按需发送通知。*注意*：以前的版本需要单独设置 egardiaserver。现在已不再需要，可以删除相应的系统服务（使用 systemctl）。

## 二进制传感器

`egardia` 平台允许您在 Home Assistant 中从 [Egardia](https://www.egardia.com)/[Woonveilig](https://www.woonveilig.nl) 二进制传感器获取数据。
目前仅支持门磁。不支持红外传感器，并且可能永远不会支持，因为其状态无法在报警控制面板之外读取。烟雾传感器和其他传感器可能会被添加，但目前不受支持。
