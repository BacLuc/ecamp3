<?php

namespace App\Tests\Api\Periods;

use App\Entity\MaterialItem;
use App\Entity\Period;
use App\Entity\ScheduleEntry;
use App\Tests\Api\ECampApiTestCase;

/**
 * @internal
 */
class DeletePeriodTest extends ECampApiTestCase {
    public function testDeletePeriodIsDeniedForAnonymousUser() {
        $period = static::getFixture('period1');
        static::createBasicClient()->request('DELETE', '/periods/'.$period->getId());
        $this->assertResponseStatusCodeSame(401);
        $this->assertJsonContains([
            'code' => 401,
            'message' => 'JWT Token not found',
        ]);
    }

    public function testDeletePeriodIsDeniedForUnrelatedUser() {
        $period = static::getFixture('period1');
        static::createClientWithCredentials(['email' => static::$fixtures['user4unrelated']->getEmail()])
            ->request('DELETE', '/periods/'.$period->getId())
        ;

        $this->assertResponseStatusCodeSame(404);
        $this->assertJsonContains([
            'title' => 'An error occurred',
            'detail' => 'Not Found',
        ]);
    }

    public function testDeletePeriodIsDeniedForInactiveCollaborator() {
        $period = static::getFixture('period1');
        static::createClientWithCredentials(['email' => static::$fixtures['user5inactive']->getEmail()])
            ->request('DELETE', '/periods/'.$period->getId())
        ;

        $this->assertResponseStatusCodeSame(404);
        $this->assertJsonContains([
            'title' => 'An error occurred',
            'detail' => 'Not Found',
        ]);
    }

    public function testDeletePeriodIsDeniedForGuest() {
        $period = static::getFixture('period1');
        static::createClientWithCredentials(['email' => static::$fixtures['user3guest']->getEmail()])
            ->request('DELETE', '/periods/'.$period->getId())
        ;

        $this->assertResponseStatusCodeSame(403);
        $this->assertJsonContains([
            'title' => 'An error occurred',
            'detail' => 'Access Denied.',
        ]);
    }

    public function testDeletePeriodIsAllowedForMember() {
        $period = static::getFixture('period1');
        static::createClientWithCredentials(['email' => static::$fixtures['user2member']->getEmail()])
            ->request('DELETE', '/periods/'.$period->getId())
        ;
        $this->assertResponseStatusCodeSame(204);
        $this->assertNull($this->getEntityManager()->getRepository(Period::class)->find($period->getId()));
    }

    public function testDeletePeriodIsAllowedForManager() {
        $period = static::getFixture('period1');
        static::createClientWithCredentials()->request('DELETE', '/periods/'.$period->getId());
        $this->assertResponseStatusCodeSame(204);
        $this->assertNull($this->getEntityManager()->getRepository(Period::class)->find($period->getId()));
    }

    public function testDeletePeriodPurgesCacheTags() {
        $client = static::createClientWithCredentials();
        $cacheManager = $this->mockCacheManager();

        $period = static::getFixture('period1');
        $scheduleEntries = $this->getEntityManager()->getRepository(ScheduleEntry::class)->findBy(['period' => $period]);
        $materialItems = $this->getEntityManager()->getRepository(MaterialItem::class)->findBy(['period' => $period]);
        $client->request('DELETE', '/periods/'.$period->getId());

        $this->assertResponseStatusCodeSame(204);

        $camp = static::getFixture('camp1');
        $campCollaboration = static::getFixture('campCollaboration1manager');
        $day1 = static::getFixture('day1period1');
        $day2 = static::getFixture('day2period1');
        $day3 = static::getFixture('day3period1');
        $dayResponsible1 = static::getFixture('dayResponsible1');
        $dayResponsible2 = static::getFixture('dayResponsible1day2period1');
        $expectedTags = [
            '/periods',
            '/days',
            '/day_responsibles',
            '/material_items',
            '/schedule_entries',
            '/periods/'.$period->getId().'/days',
            '/periods/'.$period->getId().'/schedule_entries',
            '/days/'.$day1->getId().'/day_responsibles',
            '/days/'.$day2->getId().'/day_responsibles',
            $period->getId(),
            $period->getId().'#days',
            $period->getId().'#materialItems',
            $period->getId().'#scheduleEntries',
            $camp->getId().'#periods',
            $camp->getId().'#materialItems',
            $camp->getId().'^dayNumbers',
            $campCollaboration->getId().'#dayResponsibles',
            $day1->getId(),
            $day1->getId().'#dayResponsibles',
            $day2->getId(),
            $day2->getId().'#dayResponsibles',
            $day3->getId(),
            $dayResponsible1->getId(),
            $dayResponsible2->getId(),
        ];
        foreach ($scheduleEntries as $scheduleEntry) {
            $expectedTags[] = $scheduleEntry->getId();
            $expectedTags[] = $scheduleEntry->activity->getId().'#scheduleEntries';
        }
        foreach ($materialItems as $materialItem) {
            $expectedTags[] = $materialItem->getId();
            $expectedTags[] = $materialItem->materialList->getId().'#materialItems';
        }

        self::assertEqualsCanonicalizing(array_values(array_unique($expectedTags)), $cacheManager->getInvalidatedTags());
    }

    public function testDeletePeriodFromCampPrototypeIsDeniedForUnrelatedUser() {
        $period = static::getFixture('period1campPrototype');
        static::createClientWithCredentials()->request('DELETE', '/periods/'.$period->getId());

        $this->assertResponseStatusCodeSame(403);
        $this->assertJsonContains([
            'title' => 'An error occurred',
            'detail' => 'Access Denied.',
        ]);
    }

    public function testDeletePeriodFromSharedCampIsDeniedForUnrelatedUser() {
        $period = static::getFixture('period1campShared');
        static::createClientWithCredentials()->request('DELETE', '/periods/'.$period->getId());

        $this->assertResponseStatusCodeSame(403);
        $this->assertJsonContains([
            'title' => 'An error occurred',
            'detail' => 'Access Denied.',
        ]);
    }

    public function testDeletePeriodFromSharedCampIsDeniedForInactiveUser() {
        $period = static::getFixture('period1campShared');
        static::createClientWithCredentials(['email' => static::$fixtures['user5inactive']->getEmail()])
            ->request('DELETE', '/periods/'.$period->getId())
        ;

        $this->assertResponseStatusCodeSame(403);
        $this->assertJsonContains([
            'title' => 'An error occurred',
            'detail' => 'Access Denied.',
        ]);
    }

    public function testDeletePeriodFromSharedCampIsDeniedForInvitedUser() {
        $period = static::getFixture('period1campShared');
        static::createClientWithCredentials(['email' => static::$fixtures['user6invited']->getEmail()])
            ->request('DELETE', '/periods/'.$period->getId())
        ;

        $this->assertResponseStatusCodeSame(403);
        $this->assertJsonContains([
            'title' => 'An error occurred',
            'detail' => 'Access Denied.',
        ]);
    }

    public function testDeleteLastPeriodIsRejected() {
        $period = static::getFixture('period1camp2');
        static::createClientWithCredentials()
            ->request('DELETE', '/periods/'.$period->getId())
        ;
        $this->assertResponseStatusCodeSame(422);
        $this->assertJsonContains([
            'violations' => [
                [
                    'propertyPath' => 'camp.periods',
                    'message' => 'A camp must have at least one period.',
                ],
            ],
        ]);
    }
}
