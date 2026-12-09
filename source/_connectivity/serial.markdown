---
title: "串行"
connectivity: serial
description: "串行是一种有线连接，一次发送一个比特的数据。AV 接收机、投影仪和智能电表等设备使用串行连接。"
related:
  - docs: /integrations/esphome/#about-esphome-remote-adapters-proxies
    title: ESPHome 远程适配器（代理）
  - url: https://esphome.io/projects/?type=serial
    title: ESPHome 串行代理项目
  - url: https://esphome.io/components/serial_proxy/
    title: ESPHome 串行代理组件
---

串行是一种有线连接，用于在两个设备之间一次一个比特地发送数据。它已经存在了几十年，许多设备仍然带有串行端口，你可以用它来控制设备或读取设备数据。例如 AV 接收机、投影仪、电视、带 P1 端口的智能电表和太阳能逆变器。Home Assistant 通过串行连接与这些设备通信。

串行本身不需要单独设置。你需要把设备连接到 Home Assistant 能够访问的[串行端口](#serial-port)，然后添加适用于该设备的 {% term integration %}。当集成询问使用哪个串行端口时，你选择该端口。

本页说明连接串行设备的各种方式，以及如何设置和检查连接。

## 连接串行设备的方式

Home Assistant 可以通过三种方式访问设备的串行端口：串行代理、USB 转串行适配器，或串行设备服务器。无论选择哪种方式，端口类型都必须与设备的端口匹配：TTL、<abbr title="Recommended Standard 232">RS-232</abbr> 或 <abbr title="Recommended Standard 485">RS-485</abbr>。请查看设备的文档。

### 串行代理

串行代理是一个小型设备，放置在你的设备旁边。它通过网络与 Home Assistant 共享其串行端口。当你的设备不在运行 Home Assistant 的系统旁边时，这是推荐的方式。直连串行线缆的长度有限，而且会把你的设备绑定在系统所在的位置。使用串行代理时，剩余的距离由你的网络来覆盖。建议使用有线网络连接代理。

- [Home Assistant Connect AUX-2](/home-assistant/connect/aux-2/) 是一个带两个 <abbr title="Recommended Standard 232">RS-232</abbr> 端口的串行代理。每个端口都作为独立的串行代理端口与 Home Assistant 共享。若要连接 <abbr title="Recommended Standard 485">RS-485</abbr> 设备，例如 Modbus 设备，请将受支持的 USB 转 RS-485 适配器插入其 USB 端口。该适配器会作为另一个串行代理端口共享。
- 任何其他带有空闲且类型正确的串行端口的 ESPHome 设备都可以作为串行代理。对于某些设备，有现成的串行代理项目，可以直接从浏览器安装。要查看有哪些可用项目，请参阅 [ESPHome 串行代理项目](https://esphome.io/projects/?type=serial)。

ESPHome 设备不仅可以代理串行，还可以代理其他内容，例如蓝牙。有关概览，请参阅 [ESPHome 远程适配器（代理）](/home-assistant/integrations/esphome/#about-esphome-remote-adapters-proxies)。

### USB 转串行适配器

USB 转串行适配器是一种插入运行 Home Assistant 的系统的适配器。当你的设备距离该系统足够近、可以用线缆连接时，请使用它。USB 转串行适配器按它们增加的串行端口类型出售，例如 USB 转 RS-232 或 USB 转 RS-485 适配器。请选择与设备端口匹配的适配器。

### 串行设备服务器

串行设备服务器是一种已经在你网络上共享串行端口的设备或计算机。由于与串行设备服务器的连接未加密，因此不建议使用串行设备服务器。若要通过网络连接设备，请改用 [ESPHome 串行代理](#serial-proxies)。Home Assistant 使用串行设备服务器上端口的方式也与串行代理略有不同。有关详细信息，请参阅[串行设备服务器](#serial-device-server)。

## 在 Home Assistant 中设置串行连接

要使用带串行端口的设备，请将其连接到 Home Assistant 能够访问的串行端口。然后添加适用于该设备的集成，并选择该端口。

前提条件：

- 一台带串行端口的设备，例如 AV 接收机、投影仪，或带 P1 端口的智能电表。
- 适用于该设备的 {% term integration %}。请在文档的[集成](/home-assistant/integrations/)中搜索你的设备或其品牌。
- 一种让 Home Assistant 能够访问该设备串行端口的方式：[串行代理](#serial-proxy)、[USB 转串行适配器](#usb-to-serial-adapter)或[串行设备服务器](#serial-device-server)。如需选择方面的帮助，请参阅[连接串行设备的方式](#ways-to-connect-a-serial-device)。
- 设备所期望的连接设置，例如[波特率](#baud-rate)。请查看设备的文档。

1. 将你的设备连接到 Home Assistant 能够访问的串行端口。
   - **Serial proxy**：将设备连接到 ESPHome 设备的其中一个串行端口。然后添加 [ESPHome](/home-assistant/integrations/esphome/) {% term integration %}。ESPHome 设备共享的串行端口将可供 Home Assistant 使用。
   - **USB-to-serial adapter**：将设备连接到适配器，然后将适配器插入运行 Home Assistant 的系统。
   - **Serial device server**：将设备连接到设备服务器的其中一个串行端口。在设备服务器上，将该端口共享到某个 TCP 端口，并设置设备所期望的[波特率](#baud-rate)和其他连接设置。该端口的 URL 由设备服务器的 IP 地址和该 TCP 端口组成，例如 `socket://192.168.1.10:4001`。你在第 3 步需要这个 URL。在此之前，该端口不会列在 **Serial** 面板中，因此你可以跳过第 2 步。
2. 可选：检查 Home Assistant 是否能看到该端口。前往 **Settings** > **Connectivity** > **Serial**。
   - 只要适配器或串行代理可用，端口就会被列出，无论你的设备是否已连接到它。
   - 串行代理共享的端口仅在 ESPHome 设备在线时才会列出。
   - 如果端口未列出，请选择右上角的 **Refresh** {% icon "mdi:refresh" %}。
   - 有关更多详细信息，请参阅[查看串行端口](#viewing-your-serial-ports)。
3. 为你的设备添加 {% term integration %}，例如 [Denon RS-232](/home-assistant/integrations/denon_rs232/)。
   - 要添加集成，请按照集成文档中的步骤操作。
   - 当系统询问使用哪个串行端口时，请选择你的设备所连接的端口。本地端口和串行代理端口会一起列出，并按类型分组。适合你正在设置的集成的端口会优先列出，位于 **Recommended for** 该集成之下。当你选择端口时，Home Assistant 会为其存储可用的最稳定标识符。
   - 由串行代理共享的端口会列在 **Serial proxies** 下，并附带共享该端口的 ESPHome 设备的名称。
   - 如果你自己输入本地设备路径，请使用 `/dev/serial/by-id/...` 链接，而不是 `/dev/ttyUSB0` 或 `/dev/ttyACM0` 之类的路径，因为这些路径可能会发生变化。要查找该链接，请在 **Serial** 面板中为该端口选择 **Port information**，然后复制 **Device** 字段。
   - 该列表显示 Home Assistant 在你的系统和串行代理上找到的端口。串行设备服务器上的端口不会被自动找到。要使用这样的端口，请选择 **Enter manually** 并输入其 URL，例如 `socket://192.168.1.10:4001`。有关更多详细信息，请参阅[设备路径](#device-path)。

## 查看串行端口

你可以在一个地方看到 Home Assistant 检测到的串行端口，即 **Serial** 面板。你也可以在这里查找端口的设备路径，例如在设置过程中集成要求提供该路径时。

1. 前往 **Settings** > **Connectivity** > **Serial**。
   - 在顶部，状态摘要会显示你有多少已连接的端口正在使用，以及是否有端口断开连接。
   - 端口分为三个列表：
      - **Connected**：至少由一个集成或 {% term app %} 使用的端口。
      - **Available**：已连接但未被任何集成或 {% term app %} 使用的端口。
      - **Disconnected**：由集成或 {% term app %} 使用，但当前未连接的端口。
   - 如果 Home Assistant 未找到任何串行端口，该面板会显示 **No serial ports found**。
   - 要再次查找端口（例如在插入 USB 转串行适配器之后），请选择右上角的 **Refresh** {% icon "mdi:refresh" %}。

   {% tip %}
   仅由 Modbus 使用的串行端口不会被记录为有使用者。如果 Home Assistant 检测到这样的本地端口，它会出现在 **Available** 部分，而不是 **Connected** 部分。Home Assistant 无法发现的网络端口（例如 `socket://` 端口）如果仅由 Modbus 使用，则完全不会出现在该面板中。
   {% endtip %}
2. 在每个端口下方，你会看到它的用途：
   - 每个使用该端口的 {% term app %} 和每个在 UI 中设置的集成都会列在其下方。选择其中之一可转到其设置。当前未运行的集成或应用会标记为 **not running**。
   - **Discovered by**：指明识别出该端口上的设备并准备进行设置的集成。选择此行可开始设置。
   - **Used by Modbus**：当 Modbus 连接使用此端口时显示。选择此行可打开 **Modbus** 页面，你可以在其中查看该连接及其上的单元。
   - **Can be used with**：列出支持该端口上设备的集成。仅在端口尚未被使用时显示。
3. 要查看端口的更多详细信息，请选择其旁边的 **Port information** {% icon "mdi:information-outline" %}。**Port information** 对话框会显示设备路径，以及设备的描述、制造商和序列号等详细信息。此选项适用于当前已连接的端口。
   - 要将端口用于需要设备路径的集成，例如 [Zigbee Home Automation](/home-assistant/integrations/zha/)，请复制 **Device** 字段的值。例如 `/dev/ttyAMA0`。

### Serial 面板中的端口类型

**Serial** 面板按类型对端口进行分组：

- **USB**：连接到 USB 端口的设备，例如 USB 转串行适配器。
- **Built-in**：属于你的系统硬件的串行端口。例如，[Home Assistant Yellow](/home-assistant/yellow/) 上的 Zigbee 无线电模块。
- **Serial proxies**：由 [ESPHome](/home-assistant/integrations/esphome/) 设备通过你的网络共享的串行端口。这些端口与连接到你的系统的端口一起列出，因此你可以用同样的方式使用它们。有关更多信息，请参阅[串行代理](#serial-proxy)。
- **Integration-provided**：使用 URL 而不是设备路径来寻址的串行端口，例如你用 `ser2net` 或 `socat` 暴露的远程系统上的端口。
- **Other**：Home Assistant 无法进一步识别的串行端口。

## 串行术语

本节说明 Home Assistant 文档在描述串行连接时使用的关键术语。

### 串行端口

一种按顺序一次一个比特发送数据的接口。串行端口可以内置于你的系统中，通过 [USB 转串行适配器](#usb-to-serial-adapter)添加，或由[串行代理](#serial-proxy)或[串行设备服务器](#serial-device-server)通过网络共享。

“串行”是一个宽泛的标签，可能指 RS-232、RS-422、RS-485 或 TTL 串行。

### 设备路径

Home Assistant 用来寻址串行端口的标识符。当集成询问使用哪个串行端口时，你选择或输入它。

对于通过 USB 暴露的串行端口，在可用时请使用 `/dev/serial/by-id/...` 路径。当你将适配器移到另一个 USB 端口，或将你的 Home Assistant 安装迁移到另一系统时，此路径保持不变。请避免使用 `/dev/ttyUSB0` 和 `/dev/ttyACM0` 之类的路径，因为它们是在检测到适配器时分配的，可能会发生变化。如果没有 `by-id` 链接（例如对于内置端口），请使用 `/dev/ttyS0` 之类的路径。

通过网络连接的串行端口则使用 URL 来标识，例如你用 `ser2net` 暴露的端口为 `socket://192.168.1.10:4001`。由串行代理共享的端口，其 URL 以 `esphome-hass://` 开头。

### 串行代理

一种远程适配器，通过你的网络与 Home Assistant 共享串行端口。串行代理是一种 [ESPHome](/home-assistant/integrations/esphome/) 设备，它使用 [serial proxy](https://esphome.io/components/serial_proxy/) 组件来共享其一个或多个串行端口，使 Home Assistant 可以像使用连接到你的系统的端口一样使用它们。当 {% term integration %} 要求你选择串行端口时，这些共享端口会列在你自己的系统端口旁边。

要选择串行代理，请参阅[串行代理](#serial-proxies)。

### USB 转串行适配器

一种通过 USB 为你的系统增加串行端口的设备。要选择一个，请参阅 [USB 转串行适配器](#usb-to-serial-adapters)。

### 串行设备服务器

另一种将串行端口放到网络上的方式，不使用串行代理。它可以是带一个或多个串行端口的硬件，也可以是你网络上另一台使用 [`ser2net`](https://ser2net.sourceforge.net/) 或 [`socat`](http://www.dest-unreach.org/socat/) 共享端口的计算机。

Home Assistant 使用此类端口的方式与串行代理不同：

- Home Assistant 不会自行找到该端口。只有在你在 UI 中添加的集成使用该端口后，它才会列在 **Serial** 面板中。此时它会列在 **Connected** 下，即使设备服务器离线也是如此，因为 Home Assistant 无法检查它。仅由 Modbus 使用的端口不会被列出。
- 使用 `socket://` URL 时，Home Assistant 只发送和接收数据。集成的[波特率](#baud-rate)和其他连接设置不会被传递，因此请在设备服务器本身上设置它们。如果你的设备服务器支持 <abbr title="Request for Comments">RFC</abbr> 2217，你可以改用 `rfc2217://` URL。此时 Home Assistant 会将这些设置传递给设备服务器。

Home Assistant 与设备服务器之间的连接未加密。你网络上的任何人都可以截获通过该连接发送的数据。因此，不建议使用串行设备服务器。若要通过网络连接设备，请改用[串行代理](#serial-proxies)。

如果你仍然想使用串行设备服务器，请在集成设置期间选择 **Enter manually** 并输入其端口的 URL，例如 `socket://192.168.1.10:4001`。有关更多详细信息，请参阅[设备路径](#device-path)。

### 通过串行连接的设备

你想与 Home Assistant 一起使用的设备，例如 AV 接收机、投影仪，或带 P1 端口的智能电表。它通过串行连接而不是你的网络进行通信，因此 Home Assistant 通过[串行端口](#serial-port)访问它。

### 波特率

串行连接的速度，以比特每秒为单位。Home Assistant 和所连接的设备必须使用相同的波特率，否则到达的数据将无法读取。常见值为 9600 和 115200。请查看设备的文档以了解其所使用的值。

### RS-232

一种串行连接标准，常见于接收机、投影仪和电视等设备。要使用带 <abbr title="Recommended Standard 232">RS-232</abbr> 端口的设备，通常通过 USB 转串行适配器或串行代理来连接它。

## 故障排查

{% details "A serial port is missing from the list of ports" %}

### 症状：你的设备端口未列出

你寻找设备所连接的端口，但它没有列出。这可能发生在 **Settings** > **Connectivity** > **Serial** 下的 **Serial** 面板中，或在你设置集成时的端口列表中。

#### 说明

Home Assistant 仅在能够找到端口时才会列出该端口。没有 {% term integration %} 使用的端口在不可用期间不会被列出。Home Assistant 找到端口的方式取决于它的连接方式：

- [USB 转串行适配器](#usb-to-serial-adapter)上的端口在插入适配器时被找到。
- [串行代理](#serial-proxy)共享的端口仅在 ESPHome 设备在线时被找到。
- [串行设备服务器](#serial-device-server)上的端口永远不会被自动找到。当你设置集成时，它永远不会出现在端口列表中。在 **Serial** 面板中，只有在你在 UI 中添加的集成使用它之后，它才会被列出。如果这样的端口仅由 Modbus 使用，则根本不会列出。这与本地端口不同，在这种情况下本地端口会列在 **Available** 下。

#### 解决方法

1. 要再次查找端口，请选择 **Serial** 面板右上角的 **Refresh** {% icon "mdi:refresh" %}。
2. 如果你使用 USB 转串行适配器，请确保它已插入。然后再次选择 **Refresh**。
3. 如果你使用串行代理，请确保 ESPHome 设备已通电并连接到你的网络。
4. 如果你使用串行设备服务器，则不需要该端口被列出。请在集成设置期间选择 **Enter manually** 并输入该端口的 URL，例如 `socket://192.168.1.10:4001`。

{% enddetails %}

{% details "An integration that uses a serial device server fails to set up" %}

### 症状：集成设置失败，但端口列在 Connected 下

某个集成使用[串行设备服务器](#serial-device-server)上的端口。你看到的内容取决于该集成。例如：

- 在 {% my integrations title="**Settings** > **Devices & services**" %} 下，集成显示 **Failed setup, will retry**。
- 该集成的实体不可用。

同时，**Serial** 面板将该端口列在 **Connected** 下。

#### 说明

Home Assistant 无法检查串行设备服务器是否可达。只要某个集成使用该端口，Home Assistant 就会将其列在 **Connected** 下，即使设备服务器离线也是如此。当设备服务器离线或无法访问时，集成无法连接到你的设备。

#### 解决方法

1. 确保设备服务器已通电并连接到你的网络。
2. 确保集成使用的 URL 与设备服务器的 IP 地址和 TCP 端口匹配。
3. 确保你的设备已连接到设备服务器在该 TCP 端口上共享的串行端口。

{% enddetails %}

{% details "Your device does not respond through a serial device server" %}

### 症状：设备无响应，或其数据无法读取

串行设备服务器可达，但你的设备似乎没有响应。你看到的内容取决于该集成。例如：

- 设置集成失败并出现错误，例如 **Failed to connect**，或提示你的设备未响应。
- 该集成的实体始终不可用，或显示无法读取的值。

#### 说明

使用 `socket://` URL 时，Home Assistant 只发送和接收数据。你在集成中设置的[波特率](#baud-rate)和其他连接设置不会传递给设备服务器。如果设备服务器使用的设置与你的设备不同，数据就无法正确传输。

#### 解决方法

1. 查看设备的文档，了解它期望的连接设置，例如波特率。
2. 在设备服务器上，将该端口设置为相同的设置。
3. 如果你的设备服务器支持 <abbr title="Request for Comments">RFC</abbr> 2217，你可以改用 `rfc2217://` URL，例如 `rfc2217://192.168.1.10:4001`。此时 Home Assistant 会将集成的连接设置传递给设备服务器。

{% enddetails %}

{% details "An integration stops working after a restart or after moving the adapter" %}

### 症状：集成在重启后或移动适配器后设置失败

某个集成之前工作正常，但在你重启系统或将 USB 转串行适配器插入另一个 USB 端口后，它停止工作。你看到的内容取决于该集成。例如：

- 在 {% my integrations title="**Settings** > **Devices & services**" %} 下，集成显示 **Failed setup, will retry**。
- 该集成的实体不可用。

同时，**Serial** 面板将该集成使用的端口列在 **Disconnected** 下。

#### 说明

`/dev/ttyUSB0` 或 `/dev/ttyACM0` 之类的路径是在检测到适配器时分配的，因此可能会发生变化。重启之后，或当你以不同顺序连接适配器时，你的适配器可能会获得另一个路径，集成便无法再通过旧路径找到它。适配器的 `/dev/serial/by-id/...` 链接保持不变。有关更多详细信息，请参阅[设备路径](#device-path)。

#### 解决方法

1. 前往 **Settings** > **Connectivity** > **Serial**，在 **Available** 下找到你的适配器端口。
2. 将集成的串行端口更改为该端口。更改方式取决于该集成。请参阅该集成的文档。
   - 从列表中选择端口，而不是输入 `/dev/ttyUSB0` 之类的路径。此时 Home Assistant 会为该端口存储可用的最稳定标识符。
   - 如果你自己输入路径，请使用 `/dev/serial/by-id/...` 链接。要查找它，请在 **Serial** 面板中为该端口选择 **Port information** {% icon "mdi:information-outline" %}，然后复制 **Device** 字段。

{% enddetails %}
