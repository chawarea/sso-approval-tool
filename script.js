// SSO Approval Tool - Complete Checkpoint Data from SOP Excel

// Use Case 1: FC SSO (NVF+Trans-in)
const useCase1Data = {
    title: "FC's proposal to move to Single Shift Operations (SSO) for both Vendor Freight + Trans-in",
    teams: [
        {
            name: "SNOP",
            icon: "📊",
            cssClass: "snop",
            checkpoints: [
                {
                    id: "uc1_snop_1",
                    action: "Check forward looking volume projection for NVF and Trans-in viz. with the max processing capacity.",
                    description: "FC to provide max processing capacity of NVF+Trans in single shift with SnOP and based on this SnOP to share forward looking volume projection to check if the required volumes can be met basis FCs maximum processing capacity in the one shift.",
                    impact: "IB Processing capacity of the FC",
                    owner: "FC (Max Processing Capacities) / S&OP (To verify forward looking projection)",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Capacity Planning (CP)",
            icon: "📦",
            cssClass: "cp",
            checkpoints: [
                {
                    id: "uc1_cp_1",
                    action: "Check capacity constraint in terms of dock door and receive station to ensure 4M capability to meet DPC.",
                    description: "Migration to SSO should not impact the inbound capacity (NVF+Trans).",
                    impact: "BAU IB Capacity and Peak IB Capacity",
                    owner: "FC",
                    timeline: "FC to provide confirmation on max. processing achievable per day before migration to SSO."
                },
                {
                    id: "uc1_cp_2",
                    action: "ACU Spike exception management",
                    description: "ACU arrived report for Trans-In is to be monitored on a daily basis and actioned only when trend continues for 2 days straight. High ACU GLs will be blocked accordingly in FOS. There should not be a change in mechanism post migration to SSO. FC should be able to leverage ALFA/skeletal HC for night shift in case it is leading to dock choke situation.",
                    impact: "ACU Guardrail (current:0.119)",
                    owner: "FC Ops on alignment",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Trans Execution",
            icon: "🚛",
            cssClass: "trans",
            checkpoints: [
                {
                    id: "uc1_trans_1",
                    action: "Changes in CPT time has to be aligned with both IXD and FC.",
                    description: "Changes in CPT time has to be aligned with both IXD and FC.",
                    impact: "Charge won't get added if ETA is followed",
                    owner: "FC",
                    timeline: "2 Weeks before Go-Live date"
                },
                {
                    id: "uc1_trans_2",
                    action: "CPTs arriving in post shift hours at FC",
                    description: "If no alignment is gained in making changes to the CPT time then the proposing FC needs to have adequate resources to manage the CPT/s.",
                    impact: "FC to have adequate manpower available to load/unload vehicle with the SLA.",
                    owner: "FC",
                    timeline: "1-2 weeks before Go-Live date"
                },
                {
                    id: "uc1_trans_3",
                    action: "Cancel of any CPT",
                    description: "If any CPT/s is/are to be cancelled then it has the FC proposing changes has to gain alignment from Speed, LH, INFC POC & SME.",
                    impact: "Charge won't get added if ETA is followed",
                    owner: "FC, Speed team and INFC POC and SME",
                    timeline: "2 Weeks before Go-Live date"
                },
                {
                    id: "uc1_trans_4",
                    action: "Changes in CPT/s time",
                    description: "Post alignment to make Changes in CPT time. Trans Exec. need to raise SIM for ITE to deploy.",
                    impact: "Changes has to be done minimum 1-week in advance before the Go-Live date to avoid any charge getting added to CPT.",
                    owner: "Trans Ex. and ITE teams",
                    timeline: "1-2 weeks before Go-Live date"
                },
                {
                    id: "uc1_trans_5",
                    action: "SIM raised for Changes in CPT/s",
                    description: "SIM need to have an approval from an L7 of the proposing FC.",
                    impact: "If no L7 approval is received before the ETA then it would result in charge getting added to CPT and thus Go-Live date needs to be extended",
                    owner: "FC",
                    timeline: "1-2 weeks before Go-Live date"
                }
            ]
        },
        {
            name: "IBSC",
            icon: "📋",
            cssClass: "ibsc",
            checkpoints: [
                {
                    id: "uc1_ibsc_1",
                    action: "Lead time required to move to single shift based on NVF scheduled ISA",
                    description: "Lead time required for vendor and channel partners to align the appointments needs to be evaluated based on the number of ISAs scheduled in night shift.",
                    impact: "Vendor Experience",
                    owner: "IBSC and NOC",
                    timeline: "3 weeks (including PCP)"
                },
                {
                    id: "uc1_ibsc_2",
                    action: "Existing ISAs to be honored till N+2 weeks",
                    description: "FC to honor the existing ISAs scheduled in night shift, till time we move to complete transition to single shift.",
                    impact: "Scheduling",
                    owner: "FC",
                    timeline: "-"
                },
                {
                    id: "uc1_ibsc_3",
                    action: "SSPOT update for single shift",
                    description: "SSPOT has to be updated by FC and remove night shift on LSS so that future scheduling happens in morning shift only.",
                    impact: "Scheduling and TAT",
                    owner: "FC",
                    timeline: "2 weeks prior moving to Single shift"
                },
                {
                    id: "uc1_ibsc_4",
                    action: "Skeleton support in night shift",
                    description: "There should be skeleton support in night to unload any sidelined during end of shift or long haul vehicle reaching FC by end of morning shift. We should not ask vehicle to wait till next day morning to unload in case of any sideline.",
                    impact: "Vendor Experience",
                    owner: "FC",
                    timeline: "-"
                },
                {
                    id: "uc1_ibsc_5",
                    action: "PCP CPT alignment from Sort station to FC",
                    description: "Check the PCP shipments arrival time, and inform FBA, sort station team for the upcoming changes so that PCP can be planned accordingly.",
                    impact: "Dwell, PCP CPTs",
                    owner: "FC, Sort Station, FBA team",
                    timeline: "3 weeks prior moving to Single Shift"
                },
                {
                    id: "uc1_ibsc_6",
                    action: "Large % configuration",
                    description: "L% shouldn't be lowered due to movement in Single shift. FC Ops. should align with IBSC on L% configured and plan labor accordingly.",
                    impact: "Large%",
                    owner: "IBSC/FC Operations",
                    timeline: "-"
                },
                {
                    id: "uc1_ibsc_7",
                    action: "Overlapping ISAs due to rescheduling",
                    description: "In case of rescheduling, there could be certain overlap in morning shift. FC would need to support for overlapping shipments.",
                    impact: "Dwell",
                    owner: "FC",
                    timeline: "-"
                },
                {
                    id: "uc1_ibsc_8",
                    action: "NSA, MTTS impact",
                    description: "When moved to single shift, we should not have any DD constraints, there should be enough Dock doors available on GAS.",
                    impact: "NSA on account of DD <1% MTTS on account of DD =0%",
                    owner: "IBSC",
                    timeline: "-"
                }
            ]
        },
        {
            name: "RPT (Resource Planning)",
            icon: "👥",
            cssClass: "rpt",
            checkpoints: [
                {
                    id: "uc1_rpt_1",
                    action: "EDC availability",
                    description: "EDC would be needed in case the volumes go down for single shift operation so that no excess is there in system even with volume reduction.",
                    impact: "Excess in Network",
                    owner: "PXT along with FC",
                    timeline: "-"
                },
                {
                    id: "uc1_rpt_2",
                    action: "ALFA slots",
                    description: "In case of single shift, ALFA might be constrained in terms of max slots that can be opened and should be considered as a factor while deciding. In case if FC needs to go back to two shifts, ALFA will have to be ramped up to meet the capacity ask, ramp up takes time since pool building is required.",
                    impact: "Processing Capacity",
                    owner: "PXT/FC Ops/ALFA core team",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Speed",
            icon: "⚡",
            cssClass: "speed",
            checkpoints: [
                {
                    id: "uc1_speed_1",
                    action: "Change in any IB CPT (Frequency/Day/Time) has to be aligned",
                    description: "Changes in IB CPTs may impact speed, in case inbounded units not able to catch OB CPTs",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc1_speed_2",
                    action: "CPT distribution not to be changed without alignment",
                    description: "In quoted case, Promises provided to customers for Wednesday will have IB CPT on Monday instead of Thursday, which will impact speed.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc1_speed_3",
                    action: "Capacity not to reduce",
                    description: "While shifting to single shift capacities should not be reduced.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc1_speed_4",
                    action: "OB CPTs to not get impacted - No Rollover of volume",
                    description: "While changing IB CPTs, we need to ensure inbounded units takes same time to catch OB CPTs as earlier.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                }
            ]
        }
    ]
};

// Use Case 2: FC SSO (Trans-in Only)
const useCase2Data = {
    title: "FC's proposal to move to Single Shift Operations (SSO) for Trans-in only",
    teams: [
        {
            name: "SNOP",
            icon: "📊",
            cssClass: "snop",
            checkpoints: [
                {
                    id: "uc2_snop_1",
                    action: "Check forward looking volume projection for Trans-in viz. with the max processing capacity.",
                    description: "FC to provide max processing capacity of Trans in single shift with SnOP and based on this SnOP to share forward looking volume projection.",
                    impact: "IB Processing capacity of the FC",
                    owner: "FC (Max Processing Capacities) / S&OP",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Capacity Planning (CP)",
            icon: "📦",
            cssClass: "cp",
            checkpoints: [
                {
                    id: "uc2_cp_1",
                    action: "Check capacity constraint in terms of dock door and receive station",
                    description: "Migration to SSO should not impact the inbound capacity (Trans).",
                    impact: "BAU IB Capacity and Peak IB Capacity",
                    owner: "FC",
                    timeline: "FC to provide confirmation on max. processing achievable per day"
                },
                {
                    id: "uc2_cp_2",
                    action: "ACU Spike exception management",
                    description: "ACU arrived report for Trans-In is to be monitored on a daily basis.",
                    impact: "ACU Guardrail (current:0.15)",
                    owner: "FC Ops on alignment",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Trans Execution",
            icon: "🚛",
            cssClass: "trans",
            checkpoints: [
                {
                    id: "uc2_trans_1",
                    action: "Changes in CPT time has to be aligned with both IXD and FC",
                    description: "Changes in CPT time has to be aligned with both IXD and FC.",
                    impact: "Charge won't get added if ETA is followed",
                    owner: "FC",
                    timeline: "2 Weeks before Go-Live date"
                },
                {
                    id: "uc2_trans_2",
                    action: "CPTs arriving in post shift hours at FC",
                    description: "If no alignment is gained in making changes to the CPT time then adequate resources needed.",
                    impact: "Adequate manpower for SLA",
                    owner: "FC",
                    timeline: "1-2 weeks before Go-Live date"
                },
                {
                    id: "uc2_trans_3",
                    action: "Cancel of any CPT",
                    description: "If any CPT/s is/are to be cancelled then alignment from Speed, LH, INFC POC & SME required.",
                    impact: "Charge won't get added if ETA is followed",
                    owner: "FC, Speed team and INFC POC and SME",
                    timeline: "2 Weeks before Go-Live date"
                },
                {
                    id: "uc2_trans_4",
                    action: "Changes in CPT/s time",
                    description: "Post alignment to make Changes in CPT time. Trans Exec. need to raise SIM for ITE to deploy.",
                    impact: "Changes minimum 1-week in advance",
                    owner: "Trans Ex. and ITE teams",
                    timeline: "1-2 weeks before Go-Live date"
                },
                {
                    id: "uc2_trans_5",
                    action: "SIM raised for Changes in CPT/s",
                    description: "SIM need to have an approval from an L7 of the proposing FC.",
                    impact: "L7 approval required",
                    owner: "FC",
                    timeline: "1-2 weeks before Go-Live date"
                }
            ]
        },
        {
            name: "RPT (Resource Planning)",
            icon: "👥",
            cssClass: "rpt",
            checkpoints: [
                {
                    id: "uc2_rpt_1",
                    action: "EDC availability",
                    description: "EDC would be needed in case the volumes go down for single shift operation.",
                    impact: "Excess in Network",
                    owner: "PXT along with FC",
                    timeline: "-"
                },
                {
                    id: "uc2_rpt_2",
                    action: "ALFA slots",
                    description: "In case of single shift, ALFA might be constrained in terms of max slots.",
                    impact: "Processing Capacity",
                    owner: "PXT/FC Ops/ALFA core team",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Speed",
            icon: "⚡",
            cssClass: "speed",
            checkpoints: [
                {
                    id: "uc2_speed_1",
                    action: "Change in any IB CPT has to be aligned",
                    description: "Changes in IB CPTs may impact speed.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc2_speed_2",
                    action: "CPT distribution not to be changed without alignment",
                    description: "CPT distribution changes may impact speed.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc2_speed_3",
                    action: "Capacity not to reduce",
                    description: "While shifting to single shift capacities should not be reduced.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc2_speed_4",
                    action: "OB CPTs to not get impacted",
                    description: "While changing IB CPTs, we need to ensure inbounded units takes same time to catch OB CPTs.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                }
            ]
        }
    ]
};

// Use Case 3: FC SSO (NVF Only)
const useCase3Data = {
    title: "FC's proposal to move to Single Shift Operations (SSO) for Vendor Freight only",
    teams: [
        {
            name: "SNOP",
            icon: "📊",
            cssClass: "snop",
            checkpoints: [
                {
                    id: "uc3_snop_1",
                    action: "Check forward looking volume projection for NVF",
                    description: "FC to provide max processing capacity of NVF single shift with SnOP.",
                    impact: "IB Processing capacity of the FC",
                    owner: "FC / S&OP",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Capacity Planning (CP)",
            icon: "📦",
            cssClass: "cp",
            checkpoints: [
                {
                    id: "uc3_cp_1",
                    action: "No actions required from CP POV",
                    description: "No actions required from CP POV",
                    impact: "N/A",
                    owner: "N/A",
                    timeline: "N/A",
                    isNA: true
                }
            ]
        },
        {
            name: "Trans Execution",
            icon: "🚛",
            cssClass: "trans",
            checkpoints: [
                {
                    id: "uc3_trans_1",
                    action: "No actions required as this use case is only for NVF IB",
                    description: "No actions required as this use case is only for NVF IB",
                    impact: "N/A",
                    owner: "N/A",
                    timeline: "N/A",
                    isNA: true
                }
            ]
        },
        {
            name: "IBSC",
            icon: "📋",
            cssClass: "ibsc",
            checkpoints: [
                {
                    id: "uc3_ibsc_1",
                    action: "Lead time required to move to single shift based on NVF scheduled ISA",
                    description: "Lead time required for vendor and channel partners to align the appointments.",
                    impact: "Vendor Experience",
                    owner: "IBSC and NOC",
                    timeline: "3 weeks (including PCP)"
                },
                {
                    id: "uc3_ibsc_2",
                    action: "Existing ISAs to be honored till N+2 weeks",
                    description: "FC to honor the existing ISAs scheduled in night shift.",
                    impact: "Scheduling",
                    owner: "FC",
                    timeline: "-"
                },
                {
                    id: "uc3_ibsc_3",
                    action: "SSPOT update for single shift",
                    description: "SSPOT has to be updated by FC and remove night shift on LSS.",
                    impact: "Scheduling and TAT",
                    owner: "FC",
                    timeline: "2 weeks prior moving to Single shift"
                },
                {
                    id: "uc3_ibsc_4",
                    action: "Skeleton support in night shift",
                    description: "There should be skeleton support in night to unload any sidelined vehicles.",
                    impact: "Vendor Experience",
                    owner: "FC",
                    timeline: "-"
                },
                {
                    id: "uc3_ibsc_5",
                    action: "PCP CPT alignment from Sort station to FC",
                    description: "Check the PCP shipments arrival time, and inform FBA, sort station team.",
                    impact: "Dwell, PCP CPTs",
                    owner: "FC, Sort Station, FBA team",
                    timeline: "3 weeks prior moving to Single Shift"
                },
                {
                    id: "uc3_ibsc_6",
                    action: "Large % configuration",
                    description: "L% shouldn't be lowered due to movement in Single shift.",
                    impact: "Large%",
                    owner: "IBSC/FC Operations",
                    timeline: "-"
                },
                {
                    id: "uc3_ibsc_7",
                    action: "Overlapping ISAs due to rescheduling",
                    description: "In case of rescheduling, there could be certain overlap in morning shift.",
                    impact: "Dwell",
                    owner: "FC",
                    timeline: "-"
                },
                {
                    id: "uc3_ibsc_8",
                    action: "NSA, MTTS impact",
                    description: "When moved to single shift, we should not have any DD constraints.",
                    impact: "NSA on account of DD <1% MTTS on account of DD =0%",
                    owner: "IBSC",
                    timeline: "-"
                }
            ]
        },
        {
            name: "RPT (Resource Planning)",
            icon: "👥",
            cssClass: "rpt",
            checkpoints: [
                {
                    id: "uc3_rpt_1",
                    action: "EDC availability",
                    description: "EDC would be needed in case the volumes go down.",
                    impact: "Excess in Network",
                    owner: "PXT along with FC",
                    timeline: "-"
                },
                {
                    id: "uc3_rpt_2",
                    action: "ALFA slots",
                    description: "In case of single shift, ALFA might be constrained.",
                    impact: "Processing Capacity",
                    owner: "PXT/FC Ops/ALFA core team",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Speed",
            icon: "⚡",
            cssClass: "speed",
            checkpoints: [
                {
                    id: "uc3_speed_1",
                    action: "Capacity not to reduce",
                    description: "While shifting to single shift capacities should not be reduced.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc3_speed_2",
                    action: "OB CPTs to not get impacted",
                    description: "While changing IB CPTs, we need to ensure inbounded units takes same time to catch OB CPTs.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                }
            ]
        }
    ]
};

// Use Case 4: IXD SSO (NVF+Trans-out)
const useCase4Data = {
    title: "IXD's proposal to move to Single Shift Operations (SSO) for both Vendor Freight + Trans-out",
    teams: [
        {
            name: "SNOP",
            icon: "📊",
            cssClass: "snop",
            checkpoints: [
                {
                    id: "uc4_snop_1",
                    action: "Check forward looking volume projection for NVF and Trans-out",
                    description: "IXD to provide max processing capacity of NVF+Trans out single shift with SnOP.",
                    impact: "IB Processing capacity of the IXD",
                    owner: "IXD / S&OP",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Capacity Planning (CP)",
            icon: "📦",
            cssClass: "cp",
            checkpoints: [
                {
                    id: "uc4_cp_1",
                    action: "IOL guardrails need revision in terms of SLA and units",
                    description: "Migration to SSO will result in limited time for IXDs to process units under problem solve.",
                    impact: "IOL management",
                    owner: "Trans Execution/CP",
                    timeline: "Align guardrail/SLA with IXDs before migration"
                }
            ]
        },
        {
            name: "Trans Execution",
            icon: "🚛",
            cssClass: "trans",
            checkpoints: [
                {
                    id: "uc4_trans_1",
                    action: "Changes in CPT time has to be aligned",
                    description: "Changes in CPT time has to be aligned with both IXD and IXD.",
                    impact: "Charge won't get added if ETA is followed",
                    owner: "IXD",
                    timeline: "2 Weeks before Go-Live date"
                },
                {
                    id: "uc4_trans_2",
                    action: "CPTs post shift hours at IXD",
                    description: "If no alignment is gained, adequate resources needed to manage CPT/s.",
                    impact: "Adequate manpower for SLA",
                    owner: "IXD",
                    timeline: "1-2 weeks before Go-Live date"
                },
                {
                    id: "uc4_trans_3",
                    action: "Cancel of any CPT",
                    description: "If any CPT/s is/are to be cancelled then alignment from Speed, LH, INIXD POC & SME required.",
                    impact: "Charge won't get added if ETA is followed",
                    owner: "IXD, Speed team and INIXD POC and SME",
                    timeline: "2 Weeks before Go-Live date"
                },
                {
                    id: "uc4_trans_4",
                    action: "Changes in CPT/s time",
                    description: "Post alignment to make Changes in CPT time. Trans Exec. need to raise SIM for ITE.",
                    impact: "Changes minimum 1-week in advance",
                    owner: "Trans Ex. and ITE teams",
                    timeline: "1-2 weeks before Go-Live date"
                },
                {
                    id: "uc4_trans_5",
                    action: "SIM raised for Changes in CPT/s",
                    description: "SIM need to have an approval from an L7 of the proposing IXD.",
                    impact: "L7 approval required",
                    owner: "IXD",
                    timeline: "1-2 weeks before Go-Live date"
                }
            ]
        },
        {
            name: "IBSC",
            icon: "📋",
            cssClass: "ibsc",
            checkpoints: [
                {
                    id: "uc4_ibsc_1",
                    action: "Lead time required to move to single shift based on NVF scheduled ISA",
                    description: "Lead time required for vendor and channel partners to align the appointments.",
                    impact: "Vendor Experience",
                    owner: "IBSC and NOC",
                    timeline: "3 weeks (including PCP)"
                },
                {
                    id: "uc4_ibsc_2",
                    action: "Existing ISAs to be honored till N+2 weeks",
                    description: "IXD to honor the existing ISAs scheduled in night shift.",
                    impact: "Scheduling",
                    owner: "IXD",
                    timeline: "-"
                },
                {
                    id: "uc4_ibsc_3",
                    action: "SSPOT update for single shift",
                    description: "SSPOT has to be updated by FC and remove night shift on LSS.",
                    impact: "Scheduling and TAT",
                    owner: "IXD",
                    timeline: "2 weeks prior moving to Single shift"
                },
                {
                    id: "uc4_ibsc_4",
                    action: "Skeleton support in night shift",
                    description: "There should be skeleton support in night to unload any sidelined vehicles.",
                    impact: "Vendor Experience",
                    owner: "IXD",
                    timeline: "-"
                },
                {
                    id: "uc4_ibsc_5",
                    action: "PCP CPT alignment from Sort station to IXD",
                    description: "Check the PCP shipments arrival time, and inform FBA, sort station team.",
                    impact: "Dwell, PCP CPTs",
                    owner: "IXD, Sort Station, FBA team",
                    timeline: "3 weeks prior moving to Single Shift"
                },
                {
                    id: "uc4_ibsc_6",
                    action: "Large % configuration",
                    description: "L% shouldn't be lowered due to movement in Single shift.",
                    impact: "Large%",
                    owner: "IBSC/IXD Operations",
                    timeline: "-"
                },
                {
                    id: "uc4_ibsc_7",
                    action: "Overlapping ISAs due to rescheduling",
                    description: "In case of rescheduling, there could be certain overlap in morning shift.",
                    impact: "Dwell",
                    owner: "IXD",
                    timeline: "-"
                },
                {
                    id: "uc4_ibsc_8",
                    action: "NSA, MTTS impact",
                    description: "When moved to single shift, we should not have any DD constraints.",
                    impact: "NSA on account of DD <1% MTTS on account of DD =0%",
                    owner: "IBSC",
                    timeline: "-"
                }
            ]
        },
        {
            name: "RPT (Resource Planning)",
            icon: "👥",
            cssClass: "rpt",
            checkpoints: [
                {
                    id: "uc4_rpt_1",
                    action: "EDC availability",
                    description: "EDC would be needed in case the volumes go down.",
                    impact: "Excess in Network",
                    owner: "PXT along with IXD",
                    timeline: "-"
                },
                {
                    id: "uc4_rpt_2",
                    action: "ALFA slots",
                    description: "In case of single shift, ALFA might be constrained.",
                    impact: "Processing Capacity",
                    owner: "PXT/IXD Ops/ALFA core team",
                    timeline: "-"
                }
            ]
        },
        {
            name: "Speed",
            icon: "⚡",
            cssClass: "speed",
            checkpoints: [
                {
                    id: "uc4_speed_1",
                    action: "Change in any IB CPT has to be aligned",
                    description: "Changes in IB CPTs may impact speed.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc4_speed_2",
                    action: "CPT distribution not to be changed without alignment",
                    description: "CPT distribution changes may impact speed.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc4_speed_3",
                    action: "Capacity not to reduce",
                    description: "While shifting to single shift capacities should not be reduced.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                },
                {
                    id: "uc4_speed_4",
                    action: "OB CPTs to not get impacted",
                    description: "While changing IB CPTs, we need to ensure inbounded units takes same time to catch OB CPTs.",
                    impact: "Speed Metrics",
                    owner: "Speed",
                    timeline: "1 WK for any speed impact evaluation"
                }
            ]
        }
    ]
};

// All use cases data array
const allUseCases = [useCase1Data, useCase2Data, useCase3Data, useCase4Data];

// State management
let approvalState = {};
let currentApprover = null;
let pendingApprovalData = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    renderAllCheckpoints();
    loadSavedState();
    setDefaultDates();
    loadApproverInfo();
    loadEmailRecipients();
});

// Set default dates
function setDefaultDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('requestDate').value = today;
}

// Initialize tab functionality
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab button
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update active tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// Render checkpoints for all use cases
function renderAllCheckpoints() {
    for (let i = 1; i <= 4; i++) {
        renderCheckpoints(i);
    }
}

// Render checkpoints for a specific use case
function renderCheckpoints(useCaseNum) {
    const useCaseData = allUseCases[useCaseNum - 1];
    const container = document.getElementById(`checkpoints${useCaseNum}`);
    container.innerHTML = '';
    
    useCaseData.teams.forEach(team => {
        const teamSection = document.createElement('div');
        teamSection.className = 'team-section';
        
        let checkpointsHTML = '';
        team.checkpoints.forEach(checkpoint => {
            const isNA = checkpoint.isNA || false;
            const naClass = isNA ? 'na-item' : '';
            const naBadge = isNA ? '<span class="na-badge">N/A</span>' : '';
            
            checkpointsHTML += `
                <div class="checkpoint-item ${naClass}" data-id="${checkpoint.id}">
                    <div class="checkpoint-main">
                        <input type="checkbox" id="${checkpoint.id}" class="checkpoint-check" data-usecase="${useCaseNum}" ${isNA ? 'disabled checked' : ''}>
                        <div class="checkpoint-content">
                            <strong>${checkpoint.action}${naBadge}</strong>
                            <p class="description">${checkpoint.description}</p>
                            <div class="meta">
                                <span class="impact">📈 Impact: ${checkpoint.impact}</span>
                                <span class="owner">👤 Owner: ${checkpoint.owner}</span>
                                <span class="timeline">⏰ Timeline: ${checkpoint.timeline}</span>
                            </div>
                        </div>
                    </div>
                    <div class="checkpoint-actions">
                        <textarea placeholder="Assessment notes..." class="assessment-input" data-id="${checkpoint.id}" ${isNA ? 'disabled' : ''}></textarea>
                        <select class="decision-select" data-id="${checkpoint.id}" ${isNA ? 'disabled' : ''}>
                            <option value="">Select Decision</option>
                            <option value="go">✅ GO</option>
                            <option value="nogo">❌ NO GO</option>
                            <option value="pending">⏳ PENDING</option>
                        </select>
                        <button class="approve-btn" onclick="approveCheckpoint(this, '${checkpoint.id}', ${useCaseNum})" ${isNA ? 'disabled' : ''}>Approve</button>
                    </div>
                </div>
            `;
        });
        
        teamSection.innerHTML = `
            <h4 class="team-header ${team.cssClass}">${team.icon} ${team.name}</h4>
            ${checkpointsHTML}
        `;
        
        container.appendChild(teamSection);
    });
    
    updateProgress(useCaseNum);
    updateStats(useCaseNum);
}

// Approve a checkpoint
function approveCheckpoint(button, checkpointId, useCaseNum) {
    const checkpointItem = button.closest('.checkpoint-item');
    const checkbox = checkpointItem.querySelector('.checkpoint-check');
    const assessment = checkpointItem.querySelector('.assessment-input').value;
    const decision = checkpointItem.querySelector('.decision-select').value;
    
    if (!decision) {
        showToast('Please select a decision (GO/NO GO/PENDING)', 'error');
        return;
    }
    
    // Save the state
    if (!approvalState[useCaseNum]) {
        approvalState[useCaseNum] = {};
    }
    
    approvalState[useCaseNum][checkpointId] = {
        checked: true,
        assessment: assessment,
        decision: decision,
        approvedAt: new Date().toISOString(),
        approvedBy: document.getElementById('requesterName').value || 'Unknown'
    };
    
    // Update UI
    checkbox.checked = true;
    checkpointItem.classList.add('approved');
    button.textContent = '✓ Approved';
    button.classList.add('approved');
    
    // Update progress and stats
    updateProgress(useCaseNum);
    updateStats(useCaseNum);
    
    showToast('Checkpoint approved successfully!', 'success');
    saveProgress();
}

// Update progress bar
function updateProgress(useCaseNum) {
    const checkboxes = document.querySelectorAll(`#checkpoints${useCaseNum} .checkpoint-check:not(:disabled)`);
    const checked = document.querySelectorAll(`#checkpoints${useCaseNum} .checkpoint-check:checked`).length;
    const total = checkboxes.length;
    
    const percentage = total > 0 ? Math.round((checked / total) * 100) : 0;
    const progressBar = document.getElementById(`progress${useCaseNum}`);
    progressBar.style.width = percentage + '%';
    progressBar.textContent = percentage + '%';
}

// Update statistics
function updateStats(useCaseNum) {
    const decisions = document.querySelectorAll(`#checkpoints${useCaseNum} .decision-select`);
    let goCount = 0, nogoCount = 0, pendingCount = 0;
    
    decisions.forEach(select => {
        if (select.value === 'go') goCount++;
        else if (select.value === 'nogo') nogoCount++;
        else if (select.value === 'pending') pendingCount++;
    });
    
    document.getElementById(`uc${useCaseNum}-go`).textContent = goCount;
    document.getElementById(`uc${useCaseNum}-nogo`).textContent = nogoCount;
    document.getElementById(`uc${useCaseNum}-pending`).textContent = pendingCount;
}

// Submit final decision
function submitFinalDecision(useCaseNum) {
    const decision = document.getElementById(`finalDecision${useCaseNum}`).value;
    const comments = document.getElementById(`finalComments${useCaseNum}`).value;
    
    if (!decision) {
        showToast('Please select a final decision', 'error');
        return;
    }
    
    const siteCode = document.getElementById('siteCode').value;
    const targetDate = document.getElementById('targetDate').value;
    
    if (!siteCode) {
        showToast('Please enter Site Code', 'error');
        return;
    }
    
    // Save final decision
    if (!approvalState.finalDecisions) {
        approvalState.finalDecisions = {};
    }
    
    approvalState.finalDecisions[useCaseNum] = {
        decision: decision,
        comments: comments,
        siteCode: siteCode,
        targetDate: targetDate,
        submittedAt: new Date().toISOString()
    };
    
    saveProgress();
    showToast(`Final decision for Use Case ${useCaseNum} submitted successfully!`, 'success');
}

// Save progress to localStorage
function saveProgress() {
    const data = {
        siteCode: document.getElementById('siteCode').value,
        requestDate: document.getElementById('requestDate').value,
        targetDate: document.getElementById('targetDate').value,
        requesterName: document.getElementById('requesterName').value,
        approvalState: approvalState
    };
    
    localStorage.setItem('ssoApprovalData', JSON.stringify(data));
    showToast('Progress saved!', 'info');
}

// Load saved state
function loadSavedState() {
    const savedData = localStorage.getItem('ssoApprovalData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        // Restore form fields
        if (data.siteCode) document.getElementById('siteCode').value = data.siteCode;
        if (data.requestDate) document.getElementById('requestDate').value = data.requestDate;
        if (data.targetDate) document.getElementById('targetDate').value = data.targetDate;
        if (data.requesterName) document.getElementById('requesterName').value = data.requesterName;
        
        // Restore approval state
        if (data.approvalState) {
            approvalState = data.approvalState;
            
            // Restore checkpoints UI
            for (let useCaseNum = 1; useCaseNum <= 4; useCaseNum++) {
                if (approvalState[useCaseNum]) {
                    Object.keys(approvalState[useCaseNum]).forEach(checkpointId => {
                        const state = approvalState[useCaseNum][checkpointId];
                        const checkbox = document.getElementById(checkpointId);
                        if (checkbox) {
                            checkbox.checked = state.checked;
                            const checkpointItem = checkbox.closest('.checkpoint-item');
                            if (checkpointItem) {
                                checkpointItem.classList.add('approved');
                                const assessment = checkpointItem.querySelector('.assessment-input');
                                const decision = checkpointItem.querySelector('.decision-select');
                                const approveBtn = checkpointItem.querySelector('.approve-btn');
                                
                                if (assessment) assessment.value = state.assessment || '';
                                if (decision) decision.value = state.decision || '';
                                if (approveBtn) {
                                    approveBtn.textContent = '✓ Approved';
                                    approveBtn.classList.add('approved');
                                }
                            }
                        }
                    });
                    updateProgress(useCaseNum);
                    updateStats(useCaseNum);
                }
            }
            
            // Restore final decisions
            if (approvalState.finalDecisions) {
                Object.keys(approvalState.finalDecisions).forEach(useCaseNum => {
                    const fd = approvalState.finalDecisions[useCaseNum];
                    const decisionSelect = document.getElementById(`finalDecision${useCaseNum}`);
                    const commentsArea = document.getElementById(`finalComments${useCaseNum}`);
                    if (decisionSelect) decisionSelect.value = fd.decision || '';
                    if (commentsArea) commentsArea.value = fd.comments || '';
                });
            }
        }
    }
}

// Export report
function exportReport() {
    const siteCode = document.getElementById('siteCode').value || 'Unknown';
    const requestDate = document.getElementById('requestDate').value;
    const targetDate = document.getElementById('targetDate').value;
    const requesterName = document.getElementById('requesterName').value;
    
    let report = `
                    SINGLE SHIFT OPERATIONS (SSO) APPROVAL REPORT

Site Code: ${siteCode}
Request Date: ${requestDate}
Target Go-Live Date: ${targetDate}
Requester: ${requesterName}
Report Generated: ${new Date().toLocaleString()}

`;

    for (let useCaseNum = 1; useCaseNum <= 4; useCaseNum++) {
        const useCaseData = allUseCases[useCaseNum - 1];
        report += `
--------------------------------------------------------------------------------
USE CASE ${useCaseNum}: ${useCaseData.title}
--------------------------------------------------------------------------------
`;
        
        useCaseData.teams.forEach(team => {
            report += `\n${team.icon} ${team.name}\n`;
            report += '-'.repeat(50) + '\n';
            
            team.checkpoints.forEach(checkpoint => {
                const state = approvalState[useCaseNum]?.[checkpoint.id];
                const status = state ? (state.decision === 'go' ? '✅ GO' : state.decision === 'nogo' ? '❌ NO GO' : '⏳ PENDING') : '⬜ Not Reviewed';
                
                report += `
Action: ${checkpoint.action}
Owner: ${checkpoint.owner}
Timeline: ${checkpoint.timeline}
Status: ${status}
Assessment: ${state?.assessment || 'N/A'}
`;
            });
        });
        
        // Final decision
        const finalDecision = approvalState.finalDecisions?.[useCaseNum];
        if (finalDecision) {
            report += `
FINAL DECISION: ${finalDecision.decision.toUpperCase()}
Comments: ${finalDecision.comments || 'N/A'}
Submitted At: ${new Date(finalDecision.submittedAt).toLocaleString()}
`;
        }
    }

    report += `
                              END OF REPORT
`;

    // Download report
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SSO_Approval_Report_${siteCode}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Report exported successfully!', 'success');
}

// Reset all
function resetAll() {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
        localStorage.removeItem('ssoApprovalData');
        approvalState = {};
        
        // Reset form
        document.getElementById('siteCode').value = '';
        document.getElementById('requesterName').value = '';
        document.getElementById('targetDate').value = '';
        setDefaultDates();
        
        // Reset all final decisions
        for (let i = 1; i <= 4; i++) {
            document.getElementById(`finalDecision${i}`).value = '';
            document.getElementById(`finalComments${i}`).value = '';
        }
        
        // Re-render checkpoints
        renderAllCheckpoints();
        
        showToast('All data has been reset', 'info');
    }
}

// Show toast notification
function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ============================================
// APPROVER LOGIN FUNCTIONS
// ============================================

// Load approver info from localStorage
function loadApproverInfo() {
    const savedApprover = localStorage.getItem('ssoApproverLogin');
    if (savedApprover) {
        currentApprover = savedApprover;
        showApproverDisplay();
    }
}

// Show the approver display
function showApproverDisplay() {
    const display = document.getElementById('currentApproverDisplay');
    const nameSpan = document.getElementById('currentApproverName');
    if (display && nameSpan && currentApprover) {
        nameSpan.textContent = currentApprover;
        display.style.display = 'flex';
    }
}

// Show approver modal for authentication
function showApproverModal(checkpointData) {
    pendingApprovalData = checkpointData;
    document.getElementById('approverModal').style.display = 'flex';
    document.getElementById('approverLoginId').value = currentApprover || '';
    document.getElementById('approverLoginId').focus();
}

// Close approver modal
function closeApproverModal() {
    document.getElementById('approverModal').style.display = 'none';
    pendingApprovalData = null;
}

// Confirm approver and proceed with approval
function confirmApprover() {
    const loginId = document.getElementById('approverLoginId').value.trim();
    
    if (!loginId) {
        showToast('Please enter your Login ID', 'error');
        return;
    }
    
    // Save approver info
    currentApprover = loginId;
    localStorage.setItem('ssoApproverLogin', loginId);
    showApproverDisplay();
    
    // Close modal
    closeApproverModal();
    
    // Process pending approval if any
    if (pendingApprovalData) {
        processApproval(pendingApprovalData);
        pendingApprovalData = null;
    }
    
    showToast(`Logged in as: ${loginId}`, 'success');
}

// Change approver
function changeApprover() {
    showApproverModal(null);
}

// Modified approve checkpoint with login requirement
function approveCheckpoint(button, checkpointId, useCaseNum) {
    const checkpointItem = button.closest('.checkpoint-item');
    const assessment = checkpointItem.querySelector('.assessment-input').value;
    const decision = checkpointItem.querySelector('.decision-select').value;
    
    if (!decision) {
        showToast('Please select a decision (GO/NO GO/PENDING)', 'error');
        return;
    }
    
    // Check if approver is logged in
    if (!currentApprover) {
        showApproverModal({
            button: button,
            checkpointId: checkpointId,
            useCaseNum: useCaseNum,
            assessment: assessment,
            decision: decision
        });
        return;
    }
    
    // Process approval
    processApproval({
        button: button,
        checkpointId: checkpointId,
        useCaseNum: useCaseNum,
        assessment: assessment,
        decision: decision
    });
}

// Process the actual approval
function processApproval(data) {
    const { button, checkpointId, useCaseNum, assessment, decision } = data;
    const checkpointItem = button.closest('.checkpoint-item');
    const checkbox = checkpointItem.querySelector('.checkpoint-check');
    
    // Save the state
    if (!approvalState[useCaseNum]) {
        approvalState[useCaseNum] = {};
    }
    
    approvalState[useCaseNum][checkpointId] = {
        checked: true,
        assessment: assessment,
        decision: decision,
        approvedAt: new Date().toISOString(),
        approvedBy: currentApprover
    };
    
    // Update UI
    checkbox.checked = true;
    checkpointItem.classList.add('approved');
    button.textContent = '✓ Approved';
    button.classList.add('approved');
    
    // Add approver info display
    let approverInfoDiv = checkpointItem.querySelector('.approver-info');
    if (!approverInfoDiv) {
        approverInfoDiv = document.createElement('div');
        approverInfoDiv.className = 'approver-info';
        checkpointItem.querySelector('.checkpoint-actions').appendChild(approverInfoDiv);
    }
    approverInfoDiv.innerHTML = `
        <span>✓ Approved by: <strong>${currentApprover}</strong></span>
        <span>At: ${new Date().toLocaleString()}</span>
    `;
    
    // Update progress and stats
    updateProgress(useCaseNum);
    updateStats(useCaseNum);
    
    showToast('Checkpoint approved successfully!', 'success');
    saveProgress();
}

// ============================================
// EMAIL NOTIFICATION FUNCTIONS
// ============================================

// Load saved email recipients
function loadEmailRecipients() {
    const savedRecipients = localStorage.getItem('ssoEmailRecipients');
    if (savedRecipients) {
        document.getElementById('emailRecipients').value = savedRecipients;
    }
}

// Save email recipients
function saveEmailRecipients() {
    const recipients = document.getElementById('emailRecipients').value;
    localStorage.setItem('ssoEmailRecipients', recipients);
}

// Add event listener for email input
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('emailRecipients');
    if (emailInput) {
        emailInput.addEventListener('change', saveEmailRecipients);
    }
});

// Modified submit final decision with email notification
function submitFinalDecision(useCaseNum) {
    const decision = document.getElementById(`finalDecision${useCaseNum}`).value;
    const comments = document.getElementById(`finalComments${useCaseNum}`).value;
    
    if (!decision) {
        showToast('Please select a final decision', 'error');
        return;
    }
    
    const siteCode = document.getElementById('siteCode').value;
    const targetDate = document.getElementById('targetDate').value;
    const requesterName = document.getElementById('requesterName').value;
    
    if (!siteCode) {
        showToast('Please enter Site Code', 'error');
        return;
    }
    
    // Check if approver is logged in
    if (!currentApprover) {
        showApproverModal(null);
        showToast('Please login first before submitting final decision', 'error');
        return;
    }
    
    // Save final decision
    if (!approvalState.finalDecisions) {
        approvalState.finalDecisions = {};
    }
    
    approvalState.finalDecisions[useCaseNum] = {
        decision: decision,
        comments: comments,
        siteCode: siteCode,
        targetDate: targetDate,
        submittedBy: currentApprover,
        submittedAt: new Date().toISOString()
    };
    
    saveProgress();
    
    // Send email notification
    sendEmailNotification(useCaseNum, decision, siteCode, targetDate, comments, requesterName);
    
    showToast(`Final decision for Use Case ${useCaseNum} submitted successfully!`, 'success');
}

// Send email notification
function sendEmailNotification(useCaseNum, decision, siteCode, targetDate, comments, requesterName) {
    const recipients = document.getElementById('emailRecipients').value;
    
    if (!recipients) {
        showToast('No email recipients configured. Please add recipients in Email Settings.', 'info');
        return;
    }
    
    const useCaseData = allUseCases[useCaseNum - 1];
    const decisionText = decision === 'approved' ? 'APPROVED ✅' : 
                         decision === 'rejected' ? 'REJECTED ❌' : 'CONDITIONAL ⚠️';
    
    // Create email subject
    const subject = encodeURIComponent(`SSO Decision: ${siteCode} - ${useCaseData.title} - ${decisionText}`);
    
    // Create email body
    const body = encodeURIComponent(`
Single Shift Operations (SSO) - Final Decision Notification

DECISION SUMMARY

Site Code: ${siteCode}
Use Case: ${useCaseNum} - ${useCaseData.title}
Decision: ${decisionText}
Target Go-Live Date: ${targetDate}
Requester: ${requesterName}

Submitted By: ${currentApprover}
Submitted At: ${new Date().toLocaleString()}

Comments/Conditions:
${comments || 'No additional comments'}

CHECKPOINT SUMMARY

GO: ${document.getElementById(`uc${useCaseNum}-go`).textContent}
NO GO: ${document.getElementById(`uc${useCaseNum}-nogo`).textContent}
PENDING: ${document.getElementById(`uc${useCaseNum}-pending`).textContent}


This is an automated notification from the SSO Approval Tool.
Please do not reply to this email.

For questions, contact: ${currentApprover}@amazon.com
    `);
    
    // Open email client with pre-filled data
    const mailtoLink = `mailto:${recipients}?subject=${subject}&body=${body}`;
    
    // Create a temporary link and click it
    const emailLink = document.createElement('a');
    emailLink.href = mailtoLink;
    emailLink.click();
    
    showToast('Email draft opened in your email client', 'success');
}

// Generate shareable link (for online access concept)
function generateShareableLink() {
    const data = {
        siteCode: document.getElementById('siteCode').value,
        requestDate: document.getElementById('requestDate').value,
        targetDate: document.getElementById('targetDate').value,
        requesterName: document.getElementById('requesterName').value,
        emailRecipients: document.getElementById('emailRecipients').value
    };
    
    // Create a base64 encoded state
    const encodedData = btoa(JSON.stringify(data));
    const shareableUrl = `${window.location.origin}${window.location.pathname}?data=${encodedData}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareableUrl).then(() => {
        showToast('Shareable link copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = shareableUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast('Shareable link copied to clipboard!', 'success');
    });
}

// Load data from URL parameter (for shared links)
function loadFromUrlParameter() {
    const urlParams = new URLSearchParams(window.location.search);
    const encodedData = urlParams.get('data');
    
    if (encodedData) {
        try {
            const data = JSON.parse(atob(encodedData));
            if (data.siteCode) document.getElementById('siteCode').value = data.siteCode;
            if (data.requestDate) document.getElementById('requestDate').value = data.requestDate;
            if (data.targetDate) document.getElementById('targetDate').value = data.targetDate;
            if (data.requesterName) document.getElementById('requesterName').value = data.requesterName;
            if (data.emailRecipients) document.getElementById('emailRecipients').value = data.emailRecipients;
        } catch (e) {
            console.log('Could not parse URL data');
        }
    }
}

// Initialize URL parameter loading
document.addEventListener('DOMContentLoaded', loadFromUrlParameter);
