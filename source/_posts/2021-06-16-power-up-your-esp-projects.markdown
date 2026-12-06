---
title: "Power-up your ESP8266 and ESP32 projects: browser-based installation and configure Wi-Fi via Bluetooth LE"
description: "Power-up your ESP8266 and ESP32 projects: browser-based installation, configure Wi-Fi via Bluetooth LE and a renewed ESPHome dashboard!"
date: 2021-06-16 00:00:00
date_formatted: "June 16, 2021"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
og_image: /images/blog/2021-06-power-up-your-esp-projects/social.png
---
ESP8266 和 ESP32 是中国公司乐鑫（Espressif）生产的微控制器。
微控制器是处理器性能、内存和空间都很小的微型计算机，可以与传感器交互、发送红外指令以及完成许多其他事情。

凭借 ESP 设备，乐鑫取得了令人瞩目的成就：它们的设备带有 Wi-Fi，兼容流行的 Arduino 微控制器代码，而且价格便宜。便宜到什么程度？从中国包邮 5 美元（[AliExpress][aliexpress]），或者 [Amazon][amazon] 上 15 美元两个。正因为如此便宜，它们成为了物联网产品中微控制器的事实标准，无论是制造商还是 DIY 领域的创作者都在使用。

<p class='img'>
<img
  src='/images/blog/2021-06-power-up-your-esp-projects/quindor-drzzs-esp32-wled.png'
  alt='Quindor 和 DrZzs 在玩基于 ESP32、运行 WLED 的 QuinLED'
  >
  Quindor 和 DrZzs 在玩基于 ESP32、运行 WLED 的 QuinLED
  （<a href="https://www.youtube.com/watch?v=lXHQ5iTpCfg" target="_blank">YouTube</a>）
</p>

微控制器只是计算机，没有软件就毫无用处。[ESPHome][esphome]、[WLED][wled] 和
[Tasmota][tasmota] 等开源软件让用户能够把 ESP8266 和 ESP32 设备变成强大的小机器，可以收集信息并控制设备。在你的家中，微控制器是眼睛和耳朵，而 Home Assistant 是大脑。

但这些项目都有一个共同的问题：入门困难。我们发现了三个痛点：

1. 在微控制器上安装软件。
2. 将微控制器连接到你的无线网络。
3. 配置微控制器上的软件。

这些痛点阻碍了创作者触达更广泛的受众。让本地家庭自动化取得成功是我们的使命，而这些项目及其解锁的所有可能性，都是其中重要的一部分。

**今天，我们推出一些让微控制器使用起来更简单的功能。**

## 使用人人都懂的术语

我们将开始使用用户能理解的词汇，而不是把技术术语强加给他们。像_"固件"_和_"刷机"_这样的术语虽然准确，但对没有经验的用户来说弊大于利。它们会让用户还没开始就感到不安。

因此，我们把 ESPHome 仪表盘中的_"上传固件"_改成了_"安装"_。我们也鼓励其他项目这样做。

随着用户继续把玩微控制器，事情会变得更技术化。但这一改变可能正是让他们真正坚持下去的那一点点动力。

## ESP Web Tools：通过浏览器在微控制器上安装项目

我们创建了 [ESP Web Tools][esp-web-tools]。ESP Web Tools 让项目网站能够提供出色的入门体验，用户可以通过浏览器在微控制器上安装软件。用户只需将微控制器连接到电脑，然后点击网站上的安装按钮即可。ESP Web Tools 会自动为你的微控制器选择正确的构建版本并进行安装。

这适用于 ESP8266 和 ESP32，以及这些设备的任何项目。这项技术由 Web Serial 驱动，这是一个用于串口通信的 Web 标准，已包含在 Google Chrome 和 Microsoft Edge 中。

ESP Web Tools 已经被 [WLED][wled] 和 [ESPEasy][espeasy] 采纳，作为其入门流程的一部分。

<div class='videoWrapper'>
<iframe
  width="560"
  height="315"
  src="https://www.youtube-nocookie.com/embed/k88BS8zgWq0"
  frameborder="0"
  allowfullscreen
  ></iframe>
</div>

[了解如何将 ESP Web Tools 添加到你的网站][add-esp-web-tools]

如果你手头有 ESP32 或 ESP8266 设备，可以在这里直接试用：

<center style="margin-bottom: 25px">
<script
  type="module"
  src="https://unpkg.com/esp-web-tools@10/dist/web/install-button.js?module"
></script><esp-web-install-button
  manifest="https://esphome.github.io/esp-web-tools/static/firmware_build/manifest.json"
></esp-web-install-button>
</center>

ESP Web Tools 使用了来自 [Adafruit][adafruit] 的 [@MakerMelissa][makermelissa] 编写的[代码][adafruit-esptool]。我们目前依赖一个增强的分支（fork），它可以适应更广泛的使用场景，包括我们的场景。我们已提交了一个 pull request，希望将我们的更改贡献回上游。

[ESP Web Tools 网站][esp-web-tools]

_注意：我们不喜欢使用并非在所有浏览器中都可用、也无法通过其他方式提供的技术。但在这个案例中，利大于弊。我们希望 Firefox 和 WebKit 将来能增加对 Web Serial 的支持。_

## Improv Wi-Fi：通过低功耗蓝牙配置 Wi-Fi 凭据的开放标准

我们创建了 [Improv Wi-Fi][improv]。Improv Wi-Fi 是一个免费开放的标准，任何人都可以使用它，为用户提供一种友好的方式将设备连接到无线网络。

<p class='img'>
<img
  src='/images/improv-logo.svg'
  alt='Improv Wi-Fi 标志'
  style="width: 100%"
  >
</p>

对于开源固件，让设备连接到无线网络有两种流行的方式。一种是设备自己建立一个无线网络，你需要用手机或笔记本电脑连接到它；另一种是用户在安装之前把网络和密码编译进固件。这两种方法都很困难且容易出错，用户体验很差。

看看现成的产品，你会看到另一种方式：通过低功耗蓝牙（BLE）将 Wi-Fi 凭据发送到设备。BLE 允许用户在出现问题时立即获得反馈。这项技术被许多产品使用，但目前还没有可以免费实现的开放标准。Improv Wi-Fi 就是一个可以免费实现的开放标准。

开源项目通常把控制界面作为网站托管在 ESP 设备上。Improv Wi-Fi 支持这种方式，配置完成后，用户可以被重定向到一个 URL 以完成入门流程。

<div class='videoWrapper'>
<iframe
  width="560"
  height="315"
  src="https://www.youtube-nocookie.com/embed/AdCsX7Ni6Jc"
  frameborder="0"
  allowfullscreen
  ></iframe>
</div>

Improv Wi-Fi 现在就可以用于为运行 [ESPHome][esphome] 的 ESP32 微控制器配置网络（ESP8266 设备不支持 BLE）。用户很快就能通过 Home Assistant 的 Android 和 iOS 应用使用 Improv Wi-Fi 服务来配置设备。所有这些实现都是开源的，可以用在你的项目中。

Improv Wi-Fi 还以按钮的形式提供网页版本，可以添加到你的网站上。这让用户可以在任何支持 Web Bluetooth 的浏览器中配置和设置设备。

如果你在上一节中使用过安装按钮，但还没有将它连接到无线网络，可以在这里完成该设备的入门配置：

<center style="margin-bottom: 25px">
<script
  type="module"
  src="https://www.improv-wifi.com/sdk-js/launch-button.js"
></script><improv-wifi-launch-button></improv-wifi-launch-button>
</center>

[Improv Wi-Fi 网站][improv]

## ESPHome 仪表盘：简化与精简

使用 [ESPHome][esphome] 时，用户不需要给微控制器编程，而是对它们进行配置。告诉 ESPHome 你的 ESP 设备的 3 号引脚上有一个温度传感器，ESPHome 就会在你的 ESP 设备上安装定制软件，使这些信息在 Home Assistant 中可用。

```yaml
# Example ESPHome configuration
sensor:
  - platform: dht
    pin: D2
    temperature:
      name: "Living Room Temperature"
    humidity:
      name: "Living Room Humidity"
    update_interval: 60s
```

<p class='img'>
<img
  src='/images/blog/2021-06-power-up-your-esp-projects/dht22.png'
  alt='上面的 ESPHome 示例在 Home Assistant 中的显示效果'
  />
</p>

ESPHome 仪表盘已更新，为新建配置提供了一个简化和精简的向导。现在你只需输入项目名称和 Wi-Fi 凭据，它就会通过浏览器将其安装到你的 ESP 设备上。之后的所有更新都将通过无线方式进行。

<div class='videoWrapper'>
<iframe
  width="560"
  height="315"
  src="https://www.youtube-nocookie.com/embed/luE1hjCf3HI"
  frameborder="0"
  allowfullscreen
  ></iframe>
</div>

## ESPHome：拥抱项目

我们希望让创作者能够轻松销售由 ESPHome 驱动、提供出色用户体验的产品。ESPHome 项目拥抱本地控制，并与 Home Assistant 完美集成，因此我们的用户每多买一个 ESPHome 产品，都是一次胜利。

为了让产品安装后创作者和用户之间更容易保持联系，项目现在可以在其固件中添加项目标识符和版本（[文档][esphome-project]）。在今天的版本中，这些信息将显示在设备信息、日志输出和 mDNS 发现信息中。

我们的目标是通过显示项目标志、文档和问题页面的链接，并支持安装更新，将项目更紧密地集成到 ESPHome 仪表盘中。

## 我们为什么要构建这些

Home Assistant 的使命是让本地家庭自动化成为基于云的解决方案的可行替代方案，并让每个人都能使用。

为了实现这一使命，我们成立了 Nabu Casa 公司。Nabu Casa 与社区一起开发 Home Assistant 和 ESPHome，其资金完全来自支持这一使命的人们。没有投资者，也没有贷款。

如果你想为我们的工作提供资金支持，请订阅 [Home Assistant Link][nabucasa]（前身为 Home Assistant Cloud）。

[adafruit-esptool]: https://github.com/adafruit/Adafruit_WebSerial_ESPTool
[adafruit]: https://www.adafruit.com
[add-esp-web-tools]: https://esphome.github.io/esp-web-tools/#add-website
[aliexpress]: https://www.aliexpress.com/item/1005002354577296.html
[amazon]: https://www.amazon.com/dp/B07QCP2451
[esp-web-tools]: https://esphome.github.io/esp-web-tools/
[espeasy]: https://github.com/letscontrolit/ESPEasy
[esphome-project]: https://www.esphome.io/components/esphome.html#project-information
[esphome]: https://www.esphome.io
[improv]: https://www.improv-wifi.com
[makermelissa]: https://github.com/MakerMelissa
[nabucasa]: https://www.nabucasa.com
[tasmota]: https://tasmota.github.io/docs/
[wled]: https://wled.me
