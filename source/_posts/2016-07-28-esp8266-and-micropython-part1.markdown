---
title: "ESP8266 与 MicroPython - 第 1 部分"
description: "在基于 ESP8266 的设备上使用 MicroPython 和 Home Assistant。"
date: 2016-07-28 06:00:00 +0200
date_formatted: "July 28, 2016"
author: Fabian Affolter
categories: How-To ESP8266 Micropython
og_image: /images/blog/2016-07-micropython/social.png
---

<img src='/home-assistant/images/blog/2016-07-micropython/micropython.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 12px;' width='200' />
几周前，Micropython for ESP8266 发布了第一个版本。[文档](http://docs.micropython.org/en/latest/)涵盖了非常多的内容。本文仅提供一个简短的总结，帮助你入门。

直到几周前，ESP8266 的预编译 MicroPython 二进制文件仅向 Kickstarter 众筹活动的支持者开放。现在情况已经改变，任何人都可以[下载](https://micropython.org/download/#esp8266)。

<!--more-->

最简单的方法是使用 [esptool.py](https://github.com/espressif/esptool) 来处理固件相关任务。首先擦除闪存：

```bash
$ sudo python esptool.py --port /dev/ttyUSB0 erase_flash
esptool.py v1.0.2-dev
Connecting...
Erasing flash (this may take a while)...
```

然后加载固件。你可以调整固件二进制文件的文件名。

```bash
$ sudo python esptool.py --port /dev/ttyUSB0 --baud 460800 write_flash --flash_size=8m 0 esp8266-2016-07-10-v1.8.2.bin
esptool.py v1.2-dev
Connecting...
Running Cesanta flasher stub...
Flash params set to 0x0020
Writing 540672 @ 0x0... 540672 (100 %)
Wrote 540672 bytes at 0x0 in 13.1 seconds (330.8 kbit/s)...
Leaving...
```

现在重置设备。之后你应该就能使用 [REPL（Read Evaluate Print Loop，读取-求值-打印循环）](http://docs.micropython.org/en/latest/esp8266/esp8266/tutorial/repl.html#getting-a-micropython-repl-prompt)了。在 Linux 上有 `minicom` 或 `picocom`，在 Mac 上可以使用 `screen`（例如 `screen /dev/tty.SLAB_USBtoUART 115200`），在 Windows 上可以使用 Putty 打开串口连接并获取 REPL 提示符。

[WebREPL](http://docs.micropython.org/en/latest/esp8266/esp8266/tutorial/repl.html#webrepl-a-prompt-over-wifi) 通过无线连接工作，让你可以在浏览器中轻松访问提示符。WebREPL 客户端的一个实例托管在 [http://micropython.org/webrepl](http://micropython.org/webrepl)。或者，你也可以在本地克隆他们的 [GitHub 仓库](https://github.com/micropython/webrepl)。如果你想使用本文后面提到的命令行工具 `webrepl_cli.py`，这样做是必要的。

```bash
$ sudo minicom -D /dev/ttyUSB0
#4 ets_task(4020e374, 29, 3fff70e8, 10)
WebREPL daemon started on ws://192.168.4.1:8266
Started webrepl in setup mode
could not open file 'main.py' for reading

#5 ets_task(4010035c, 3, 3fff6360, 4)
MicroPython v1.8.2-9-g805c2b9 on 2016-07-10; ESP module with ESP8266
Type "help()" for more information.
>>>
```

{% note %}

公开构建的固件可能与分发给 Kickstarter 众筹活动支持者的固件有所不同，尤其是在[可用模块](http://docs.micropython.org/en/latest/esp8266/quickref.html)、开启的调试消息等方面。此外，WebREPL 可能默认不会启动。

{% endnote%}

将一个 LED 连接到引脚 5（或你选择的其他引脚），以检查 ESP8266 是否按预期工作。

```python
>>> import machine
>>> pin = machine.Pin(5, machine.Pin.OUT)
>>> pin.high()
```

你可以通过 `pin.high()` 和 `pin.low()` 改变其状态来切换 LED 的开关。

许多 ESP8266 开发板都带有板载光电池或连接到 ESP8266 模拟引脚的光敏电阻（LDR），检查一下你是否能获取到数值。

```python
>>> import machine
>>> brightness = machine.ADC(0)
>>> brightness.read()
```

请确保你熟悉 REPL 和 WebREPL，因为很快就会用到。记住 WebREPL 访问的密码。

阅读关于如何设置无线连接的[说明](http://docs.micropython.org/en/latest/esp8266/esp8266/tutorial/network_basics.html)。基本上，你需要向微控制器上传一个 `boot.py` 文件，由该文件负责连接设置。下面是一个示例，它与[文档](http://docs.micropython.org/en/latest/esp8266/esp8266/tutorial/network_basics.html#configuration-of-the-wifi)中展示的内容大致相同。

```python
def do_connect():
    import network

    SSID = 'SSID'
    PASSWORD = 'PASSWORD'

    sta_if = network.WLAN(network.STA_IF)
    ap_if = network.WLAN(network.AP_IF)
    if ap_if.active():
        ap_if.active(False)
    if not sta_if.isconnected():
        print('connecting to network...')
        sta_if.active(True)
        sta_if.connect(SSID, PASSWORD)
        while not sta_if.isconnected():
            pass
    print('Network configuration:', sta_if.ifconfig())
```

使用 `webrepl_cli.py` 或 WebREPL 上传此文件：

```bash
python webrepl_cli.py boot.py 192.168.4.1:/boot.py
```

重启后，你应该能在终端中看到你当前的 IP 地址。

```bash
>>> Network configuration: ('192.168.0.10', '255.255.255.0', '192.168.0.1', '192.168.0.1')
```

首先，让我们为 Home Assistant 传感器的状态创建一个简单的消费者。放入 `main.py` 的代码是上面代码与 Home Assistant [RESTful API](https://developers.home-assistant.io/docs/api/rest/) 的混合。如果厨房的温度高于 20 °C，则连接到引脚 5 的 LED 将被点亮。

{% warning %}

如果缺少某个模块，你需要从 [MicroPython Library overview](https://github.com/micropython/micropython-lib) 下载它，并使用 `webrepl_cli.py` 手动上传到 ESP8266。

{% endwarning %}

```python
# Sample code to request the state of a Home Assistant entity.

API_PASSWORD = 'YOUR_PASSWORD'
URL = 'http://192.168.0.5:8123/api/states/'
ENTITY = 'sensor.kitchen_temperature'
TIMEOUT = 30
PIN = 5

def get_data():
    import urequests
    url = '{}{}'.format(URL, ENTITY)
    headers = {'x-ha-access': API_PASSWORD,
               'content-type': 'application/json'}
    resp = urequests.get(URL, headers=headers)
    return resp.json()['state']

def main():
    import machine
    import time

    pin = machine.Pin(PIN, machine.Pin.OUT)
    while True:
        try:
            if int(get_data()) >= 20:
                pin.high()
            else:
                pin.low()
        except TypeError:
            pass
        time.sleep(TIMEOUT)

if __name__ == '__main__':
    print('Get the state of {}'.format(ENTITY))
    main()
```

按照与 `boot.py` 相同的方式上传 `main.py`。重启（`>>> import machine` 和 `>>> machine.reboot()`）或重新上电后，你的物理通知器就准备好了。

如果遇到问题，请在 REPL 中按 "Ctrl+c" 停止代码执行，输入 `>>> import webrepl` 和 `>>> webrepl.start()`，然后上传你修复后的文件。
