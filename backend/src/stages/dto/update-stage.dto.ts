import { PartialType } from '@nestjs/mapped-types';
import { CreateStageDto } from './create-stage.dto';

// Tous les champs deviennent optionnels pour PATCH
export class UpdateStageDto extends PartialType(CreateStageDto) {}
