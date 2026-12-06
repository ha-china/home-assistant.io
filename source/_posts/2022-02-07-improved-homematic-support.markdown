---
layout: post
title: "New Add-on for HomeMatic/homematicIP support - Action Required"
description: "To improve HomeMatic support in the future we are deprecating the current HomeMatic CCU add-on in favor of the more feature rich RaspberryMatic CCU Add-on."
date: 2022-02-07 00:00:00
date_formatted: "February 07, 2022"
author: Stefan Agner
author_twitter: falstaff_ch
comments: true
categories:
- Announcements
---
如果你正在 Home Assistant 中使用 HomeMatic/homematicIP 智能家居产品，未来将更加光明。

[RaspberryMatic](https://raspberrymatic.de/de/home/) 团队在过去几个月里一直努力工作，使其替代性的"HomeMatic CCU"操作系统成为一个毫无妥协、功能完备的 [Home Assistant 附加组件](https://github.com/jens-maus/RaspberryMatic/tree/master/home-assistant-addon)。由于这个第三方附加组件的功能远比我们自己的"HomeMatic CCU"附加组件先进，它现在是推荐的附加组件，可让你把 Home Assistant 同时用作 HomeMatic CCU 智能家居中央主机。官方仓库中旧的"HomeMatic CCU"附加组件现已被弃用。

为了让迁移尽可能顺利，我们最新的附加组件版本增加了最后一项功能：创建并导出备份。前往 WebUI 并点击"Create Backup"，即可生成一个 `.sbk` 系统备份文件。停止我们的"HomeMatic CCU"附加组件，安装"[RaspberryMatic CCU 附加组件](https://github.com/jens-maus/RaspberryMatic/wiki/Installation-HomeAssistant)"并导入备份文件，你的所有 HomeMatic/homematicIP 设备将立即可用。特别要感谢 Jens Maus 促成了这一切！

<a href='https://github.com/jens-maus/RaspberryMatic/tree/master/home-assistant-addon'><img src='/images/blog/2022-02/raspberrymatic-ccu-addon.png' style='border: 0;box-shadow: none;'></a>

此外，从 Home Assistant OS 7.3 开始，HAOS 支持在使用 [HmIP-RFUSB](https://de.elv.com/elv-homematic-ip-arr-bausatz-rf-usb-stick-fuer-alternative-steuerungsplattformen-hmip-rfusb-fuer-smart-home-hausautomation-152306) 射频 USB 适配器配合"RaspberryMatic CCU"附加组件时进行 HomeMatic+homematicIP 双重通信。不过，这一变更也会对仍在使用旧 HomeMatic CCU 附加组件的旧安装引入设备重命名：使用 HmIP-RFUSB 时，你需要在 OS 7.3 升级后手动将"hmip"设备设置更新为 `/dev/raw-uart`。或者更好的做法是：立即迁移到 RaspberryMatic CCU 附加组件，以获得像厂商提供的"CCU3"那样完整的无云端智能家居中央主机功能。

最后同样重要的是，彻底重构 Home Assistant 内部 HomeMatic/homematicIP 设备集成层的工作刚刚启动。虽然仍处于**早期开发**阶段，但[这次彻底的重新设计](https://github.com/danielperna84/custom_homematic)将带来出色的新功能、更加简便的设置，以及对所有 HomeMatic/homematicIP 设备更完整的集成。

因此，在 Home Assistant 中使用 HomeMatic/homematicIP 设备的未来从未如此光明，快来参与其中吧！
