import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TechnologyModel } from './technology.model.js';
import { getTechnologies } from './technology.service.js';
import { TechnologyCategory } from './technology-category.enum.js';

vi.mock('./technology.model.js', () => ({
    TechnologyModel: {
        find: vi.fn(),
    },
}));

describe('TechnologyService', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should retrieve only active technologies', async () => {
        const mockTechnologies = [
            {
                name: 'Angular',
                slug: 'angular',
                isActive: true,
            },
        ];

        const leanMock = vi.fn().mockResolvedValue(mockTechnologies);
        const sortMock = vi.fn().mockReturnValue({
            lean: leanMock,
        });

        vi.mocked(TechnologyModel.find).mockReturnValue({
            sort: sortMock,
        } as unknown as ReturnType<typeof TechnologyModel.find>);

        const result = await getTechnologies();

        expect(TechnologyModel.find).toHaveBeenCalledWith({
            isActive: true,
        });

        expect(sortMock).toHaveBeenCalledWith({
            order: 1,
            name: 1,
        });

        expect(result).toEqual(mockTechnologies);
    });

    it('should filter active technologies by category', async () => {
        const leanMock = vi.fn().mockResolvedValue([]);
        const sortMock = vi.fn().mockReturnValue({
            lean: leanMock,
        });
    
        vi.mocked(TechnologyModel.find).mockReturnValue({
            sort: sortMock,
        } as unknown as ReturnType<typeof TechnologyModel.find>);
    
        await getTechnologies({
            category: TechnologyCategory.FRONTEND,
        });
        
        expect(TechnologyModel.find).toHaveBeenCalledWith({
            isActive: true,
            category: TechnologyCategory.FRONTEND,
        });

        expect(sortMock).toHaveBeenCalledWith({
            order: 1,
            name: 1,
        });
    });

    
    it('should return technologies from the database', async () => {
        const mockTechnologies = [
            {
                name: 'Angular',
                slug: 'angular',
                category: TechnologyCategory.FRONTEND,
                isActive: true,
            },
            {
                name: 'TypeScript',
                slug: 'typescript',
                category: TechnologyCategory.LANGUAGE,
                isActive: true,
            },
        ];
    
        const leanMock = vi.fn().mockResolvedValue(mockTechnologies);
        const sortMock = vi.fn().mockReturnValue({
            lean: leanMock,
        });
    
        vi.mocked(TechnologyModel.find).mockReturnValue({
            sort: sortMock,
        } as unknown as ReturnType<typeof TechnologyModel.find>);
    
        const result = await getTechnologies();
    
        expect(result).toEqual(mockTechnologies);
        expect(result).toHaveLength(2);
    });
    
});
