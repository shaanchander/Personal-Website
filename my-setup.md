# My Setup — Shaan Chander

> Computers, home server, and network.

Plain-markdown mirror of <https://shaanchander.ca/my-setup.html> for AI agents and other machines.

## Home Server

| Component | Spec |
| --- | --- |
| OS | Unraid |
| CPU | AMD Ryzen 9 5950X, 16 cores |
| Motherboard | ASUS ROG Crosshair VIII Dark Hero |
| GPU | NVIDIA GeForce RTX 3090 |
| Memory | 64GB DDR4-3600 (2 × 32 GB Corsair CMH64GX4M2D3600C18) |
| Cooling | Noctua NH-U12A |
| Chassis | Rosewill RSV-R4200U 4U rackmount |
| UPS | APC BR1500MS2 |
| KVM | [DIY PiKVM v2](https://docs.pikvm.org/v2/) |
| Storage | 4 × 16 TB and 4 × 20 TB WD Red Pro array; 2 TB WD Red SN700 write cache; 2 TB Samsung 980 PRO for VMs and Docker |

How I use it:

- As a NAS for backups, file storage, etc.
- Running various Docker containers
- Running a few VMs
- Running local AI on the GPU (currently Qwen 3.8 27B)

## Network

| Component | Spec |
| --- | --- |
| Gateway and controller | Ubiquiti Dream Machine Special Edition (UDM-SE) |
| Switch | Ubiquiti UniFi Switch EnterpriseXG 24 (24x 10GbE) |
| Server connection | 2.5 GbE + 1 GbE active-backup |
| Wi-Fi | 3 × Ubiquiti UniFi U6 Mesh access points |

## Personal Machine

| Component | Spec |
| --- | --- |
| Laptop | MacBook Pro, 14-inch, M5 Pro, 18-core CPU, 20-core GPU, 64 GB RAM, 1 TB storage |

How I use it:

- Day-to-day work (school, personal, etc.)
- Local AI (prefill is slower than the server, but 64GB of unified memory lets me run larger models with greater context and concurrency)