---
title: "操作系统错误：Bad message"
description: "有关当操作系统错误将安装标记为不健康（unhealthy）时该如何处理的更多信息。"
---

## 问题

Supervisor 在文件操作期间收到了操作系统错误（Python OSError 异常）。报告的错误编号为 74，即 "Bad message"，这通常是在文件系统损坏时引发的。文件系统损坏可能由断电或系统未能正常关机导致。

## 解决方案

通常情况下，Home Assistant 能够从文件系统损坏中恢复。如果您是第一次看到此错误，请忽略它。如果问题恶化，请务必创建完整备份，并将其下载或存储到其他系统上。

如果系统重启后此问题仍然出现，则可能是您的系统配置或硬件存在问题。请考虑重新干净地安装操作系统。如果您使用的是外置 USB 驱动器，请考虑更换 USB 适配器或 SSD。如果您确信硬件没有问题，并且您使用的是 Raspberry Pi，则可能与某些 UAS 驱动器不兼容有关。欲了解更多背景信息，请阅读这篇 [Raspberry Pi 论坛帖子][rpi-forum-uas]。Home Assistant OS 维护了一份禁用 UAS 以规避此问题的设备列表（请查看安装第一个分区上的 config.txt）。如果您设备的 USB PID/VID 不在列表中，请考虑在 Home Assistant OS 项目中[提交一个 issue][haos-issue]。

[rpi-forum-uas]: https://forums.raspberrypi.com/viewtopic.php?t=245931
[haos-issue]: https://github.com/home-assistant/operating-system/issues/new/choose
