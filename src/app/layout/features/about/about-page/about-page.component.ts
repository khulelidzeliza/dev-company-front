import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CtaBannerComponent } from '../../../../shared/cta-banner/cta-banner.component';
import { OurStoryComponent } from '../components/our-story/our-story.component';
import { CompanyTimelineComponent } from '../components/company-timeline/company-timeline.component';
import { MissionVisionComponent } from '../components/mission-vision/mission-vision.component';
import { CompanyValuesComponent } from '../components/company-values/company-values.component';
import { FoundersComponent } from '../components/founders/founders.component';

@Component({
  selector: 'app-about-page',
  imports: [
    TranslatePipe,
    CtaBannerComponent,
    OurStoryComponent,
    CompanyTimelineComponent,
    MissionVisionComponent,
    CompanyValuesComponent,
    FoundersComponent
  ],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss'
})
export class AboutPageComponent {}
