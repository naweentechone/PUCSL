import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { DataSubmitterNavigationComponent } from "../components/data-submitter-navigation.component";
import { TemplateManualModalComponent } from "../components/template-manual-modal.component";
import { RejectionModalComponent } from "../components/rejection-modal.component";
import { HistoryModalComponent } from "../components/history-modal.component";
import { FileUploadModalComponent } from "../components/file-upload-modal.component";

@Component({
  selector: "app-rejected-submission",
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    DataSubmitterNavigationComponent,
    TemplateManualModalComponent,
    RejectionModalComponent,
    HistoryModalComponent,
    FileUploadModalComponent,
  ],
  templateUrl: "./rejected-submission.component.html",
})
export class RejectedSubmissionComponent {
  showManualModal = false;
  showRejectionModal = false;
  showHistoryModal = false;
  showFileUploadModal = false;
  selectedSubmission: any = null;

  submission = {
    id: "NM_202406",
    title: "Net Metering June 2024 | Version 2.1",
    subId: "SUB-EE-2464193",
    submittedDate: "2024 - 07 -05  3:25 PM",
    rejectedDate: "2024 - 07 -05  3:25 PM",
    tags: [
      { label: "Energy", color: "#F35353" },
      { label: "Operational", color: "#128ECE" },
      { label: "Electricity", color: "#12CEB0" },
    ],
  };

  onView() {
    this.selectedSubmission = this.submission;
    this.showRejectionModal = true;
  }

  onHistory() {
    this.selectedSubmission = this.submission;
    this.showHistoryModal = true;
  }

  onDownload() {
    console.log("Download submission:", this.submission);
  }

  onManual() {
    console.log("View manual:", this.submission);
    this.selectedSubmission = this.submission;
    this.showManualModal = true;
  }

  onResubmit() {
    this.selectedSubmission = this.submission;
    this.showFileUploadModal = true;
  }

  closeManualModal() {
    this.showManualModal = false;
    this.selectedSubmission = null;
  }

  closeRejectionModal() {
    this.showRejectionModal = false;
    this.selectedSubmission = null;
  }

  onDownloadErrorReport() {
    console.log("Download error report:", this.selectedSubmission);
  }

  onProceedToResubmit() {
    console.log("Proceed to resubmit:", this.selectedSubmission);
    this.closeRejectionModal();
  }
}
